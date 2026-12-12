"""P-F uniquement. Linux et libseccomp, sans serveur ni profil Web."""
import ctypes as c
import errno
import hashlib
import json
import os
from pathlib import Path
import resource
import signal
import stat
import tempfile
import re
import time

ROOT = Path(__file__).resolve().parent
DIGEST = "3b28ca7eaee27637677578869953abe22ebea2a5eeb9118349982be32919428a"


class Argument(c.Structure):
    _fields_ = [('arg', c.c_uint), ('op', c.c_int),
                ('value', c.c_uint64), ('mask', c.c_uint64)]


def restrict(*names, unix_only=False):
    lib = c.CDLL("libseccomp.so.2")
    lib.seccomp_init.restype = c.c_void_p
    ctx = c.c_void_p(lib.seccomp_init(0x7fff0000))  # SCMP_ACT_ALLOW
    if not ctx:
        raise OSError
    try:
        # TSYNC : appliquer aussi aux fils d'exécution de Qt.
        if lib.seccomp_attr_set(ctx, 4, 1):
            raise OSError
        if unix_only:
            # socket(domain != AF_UNIX, ...) -> EPERM, avant Qt.
            nr = lib.seccomp_syscall_resolve_name(b'socket')
            rule = Argument(0, 1, 1, 0)
            if lib.seccomp_rule_add_array(ctx, 0x50000 | errno.EPERM, nr, 1, c.byref(rule)):
                raise OSError
        for name in names:
            nr = lib.seccomp_syscall_resolve_name(name.encode())
            if nr < 0 or lib.seccomp_rule_add(ctx, 0x50000 | errno.EPERM, nr, 0):
                raise OSError
        if lib.seccomp_load(ctx):
            raise OSError
    finally:
        lib.seccomp_release(ctx)


def prepare(offscreen=False):
    restrict(unix_only=True)
    resource.setrlimit(resource.RLIMIT_CORE, (0, 0))
    os.umask(0o077)
    display = os.environ.get('DISPLAY', '')
    auth = os.environ.get('XAUTHORITY', str(Path.home() / '.Xauthority'))
    if not offscreen and not re.fullmatch(r':\d+(?:\.\d+)?', display):
        raise RuntimeError("Écran X11 local requis.")
    temp = tempfile.mkdtemp(dir='/dev/shm', prefix='pf-')
    os.environ.clear()
    os.environ.update(HOME=temp, FONTCONFIG_FILE=str(ROOT / 'fonts.conf'), TMPDIR=temp, XDG_RUNTIME_DIR=temp,
                      LANG='C.UTF-8', DISPLAY=display, XAUTHORITY=auth,
                      QT_QPA_PLATFORM='offscreen' if offscreen else 'xcb',
                      QT_IM_MODULE='compose', QT_ACCESSIBILITY='0',
                      DBUS_SESSION_BUS_ADDRESS='disabled:', QT_X11_NO_MITSHM='1')
    return temp


def seal():
    # Après initialisation graphique et préouverture du seul fichier permis.
    restrict('socket', 'connect', 'bind', 'listen', 'accept', 'accept4',
             'execve', 'execveat', 'open', 'openat', 'openat2', 'creat',
             'truncate', 'ftruncate', 'unlink', 'unlinkat', 'rename',
             'renameat', 'renameat2', 'mkdir', 'mkdirat', 'io_uring_setup')


class Session:
    def __init__(self, identity):
        self.fd = None
        self.end = 0
        if identity != 'lecteur':
            raise PermissionError
        self.fd = os.open(ROOT / 'a.json', os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
        if not stat.S_ISREG(os.fstat(self.fd).st_mode):
            self.close()
            raise PermissionError
        self.end = self.now() + 1800

    @staticmethod
    def now():
        return time.clock_gettime(time.CLOCK_BOOTTIME)

    def valid(self):
        return self.now() < self.end

    def request(self, operation, course):
        if not self.valid() or self.fd is None or (operation, course) != ('read', 'A'):
            raise PermissionError
        try:
            raw = os.read(self.fd, 65537)
        finally:
            os.close(self.fd)
            self.fd = None
        if hashlib.sha256(raw).hexdigest() != DIGEST:
            self.close()
            raise PermissionError
        return json.loads(raw)

    def close(self):
        self.end = 0
        if self.fd is not None:
            os.close(self.fd)
            self.fd = None


def arm():
    signal.signal(signal.SIGUSR1, signal.SIG_DFL)
    signal.alarm(1800)
