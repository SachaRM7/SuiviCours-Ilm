"""Contrôles sur fixtures uniquement. Lancer avec /usr/bin/python3 -IB essais.py."""
import hashlib
import os
from pathlib import Path
import re
import signal
import socket
import subprocess
import sys
import tempfile
import time

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))
import isolation


def refuse(fn, *args):
    try:
        fn(*args)
    except PermissionError:
        return
    raise AssertionError("Refus attendu")


def exercise(case):
    temp = isolation.prepare(offscreen=not os.getenv('DISPLAY'))
    refuse(socket.socket, socket.AF_INET)
    refuse(socket.socket, socket.AF_INET6)
    refuse(isolation.Session, 'intrus')
    import reader
    from PyQt5.QtCore import QEvent, Qt
    from PyQt5.QtTest import QTest

    app, w = reader.create()
    session = w.session
    doc = w.article.doc
    scroll = w.view.verticalScrollBar()
    assert doc.isEmpty() and not w.course and w.start.isVisible()
    assert not w.positions and w.scale == 1 and not scroll.value()
    for target in ('B', '../a.json', '', 'A?v=2'):
        refuse(session.request, 'read', target)
    for op in ('write', 'delete', 'export', 'save', 'note'):
        refuse(session.request, op, 'A')
    refuse(os.open, ROOT/'b.json', os.O_RDONLY)
    refuse(os.open, ROOT.parent, os.O_RDONLY)
    refuse(os.open, ROOT/'a.json', os.O_WRONLY)
    refuse(os.open, temp+'/test', os.O_WRONLY | os.O_CREAT)
    refuse(socket.socket, socket.AF_UNIX)
    QTest.keyClick(w.start, Qt.Key_Space)
    QTest.qWait(60)
    if case == 'altération':
        assert not w.course and doc.isEmpty() and not w.isVisible()
        os.rmdir(temp)
        return
    refuse(session.request, 'read', 'A')
    assert w.course and w.isVisible() and 'PF-A-' in doc.toPlainText()
    assert w.view.focusWidget() is w.view
    assert w.article.arabic[0].blockFormat().layoutDirection() == Qt.RightToLeft
    assert 'قَطْرَةُ' in doc.toPlainText()
    assert scroll.maximum() > 600
    QTest.keyClick(w.view, Qt.Key_PageDown)
    QTest.qWait(40)
    y = scroll.value()
    assert y > 0
    QTest.keyClick(w.view, Qt.Key_Right)
    assert w.index == 1 and scroll.value() == 0
    QTest.keyClick(w.view, Qt.Key_Left)
    assert w.index == 0 and scroll.value() == y
    for _ in range(3):
        QTest.keyClick(w.view, Qt.Key_Plus)
    assert w.sizeLabel.text() == '40 px' and scroll.value() > y
    w.resize(720, 520)
    QTest.qWait(60)
    for i, part in enumerate(w.course['parts']):
        w.jump(i)
        app.processEvents()
        assert doc.idealWidth() <= w.article.width() + 1
        assert w.view.horizontalScrollBar().maximum() == 0
        text = doc.toPlainText().replace('\u2067', '').replace('\u2069', '')
        assert all(t in text for t in part['body'])
        assert 'PF-B-' not in text and not doc.isUndoAvailable()
    assert '<script>' in text and 'file:///' in text and 'javascript:' in text
    for pos in range(doc.characterCount()):
        cursor = reader.QTextCursor(doc)
        cursor.setPosition(pos)
        assert not cursor.charFormat().isAnchor() and not cursor.charFormat().isImageFormat()
    scroll.setValue(scroll.maximum())
    QTest.mouseClick(w.article, Qt.LeftButton)
    assert w.isVisible() and w.index == 2
    print(temp, flush=True)
    if case in ('SIGKILL', 'retrait'):
        os.kill(os.getpid(), signal.SIGKILL if case == 'SIGKILL' else signal.SIGUSR1)
    elif case == 'expiration':
        time.time = lambda: 9999999999
        assert session.valid()
        time.time = lambda: -99999999
        session.end = session.now() + .05
        QTest.qWait(380)
    elif case == 'verrou':
        app.sendEvent(w, QEvent(QEvent.WindowDeactivate))
    else:
        QTest.keyClick(w.view, Qt.Key_Escape)
    assert not w.isVisible() and doc.isEmpty() and not w.positions and not w.course
    assert not session.valid()
    refuse(session.request, 'read', 'A')
    os.rmdir(temp)


def run():
    from PyQt5.QtCore import QT_VERSION_STR, PYQT_VERSION_STR
    inputs = [ROOT/'a.json', ROOT/'b.json']
    markers = [re.search(rb'PF-[AB]-[A-F0-9]+', f.read_bytes())[0] for f in inputs]

    def clean(data):
        for m in markers:
            assert m not in data and m.decode().encode('utf-16le') not in data

    def snapshot():
        return {p: (p.stat().st_mtime_ns, hashlib.sha256(p.read_bytes()).hexdigest())
                for p in ROOT.rglob('*') if p.is_file()}

    before = snapshot()
    print('Python', sys.version.split()[0], 'Qt', QT_VERSION_STR, 'PyQt', PYQT_VERSION_STR,
          'X11' if os.getenv('DISPLAY') else 'offscreen')
    for f in inputs:
        print(f.name, before[f][1])
    cmd = [sys.executable, '-IB', str(Path(__file__).resolve())]
    for case in ('fermeture', 'verrou', 'expiration', 'retrait', 'SIGKILL', 'réouverture'):
        with tempfile.TemporaryDirectory(dir='/dev/shm') as tmp:
            trace = Path(tmp)/'trace'
            result = subprocess.run(['strace', '-f', '-qq', '-yy', '-s', '0', '-o', str(trace),
                                     '-e', 'trace=%file,socket,connect,bind,listen,accept,accept4,write,writev',
                                     *cmd, case],
                                    capture_output=True, timeout=15)
            clean(result.stdout + result.stderr + trace.read_bytes())
            assert result.returncode == {'retrait': -10, 'SIGKILL': -9}.get(case, 0), result.stderr
            assert not result.stderr
            temp = Path(result.stdout.decode().strip())
            assert temp.parent == Path('/dev/shm') and temp.name.startswith('pf-')
            residue = temp.exists()
            if residue:
                for f in temp.rglob('*'):
                    if f.is_file():
                        clean(f.read_bytes())
                assert not list(temp.iterdir())
                temp.rmdir()
            lines = trace.read_text().splitlines()
            ok = [s for s in lines if re.search(r' = [0-9]+(?:<.*>)?$', s)]
            opens = [s for s in ok if re.search(r'\bopen(at|at2)?\(', s)]
            assert not any('O_WRONLY' in s or 'O_RDWR' in s or 'O_CREAT' in s for s in opens)
            # -yy donne la cible réelle du descripteur, -s 0 omet les charges.
            allowed = {str(f) for f in before} | {str(ROOT)}
            targets = [re.search(r' = [0-9]+<(.+)>$', s)[1] for s in opens]
            for target in targets:
                assert target in allowed or target.startswith(
                    ('/etc/', '/usr/', '/sys/', '/proc/', '/lib/', str(temp)+'/')), target
            writes = [s for s in lines if re.search(r'\bwritev?\(', s)]
            assert all(re.search(r'\bwritev?\(\d+<(UNIX-STREAM:|\{eventfd-|pipe:)', s)
                       for s in writes)
            assert not any('b.json' in s for s in opens)
            assert len([s for s in opens if 'a.json"' in s and 'O_RDONLY' in s]) == 1
            sockets = [s for s in ok if re.search(r'\b(socket|connect|bind|listen|accept4?)\(', s)]
            assert all('AF_UNIX' in s and ('socket(' in s or '.X11-unix' in s) for s in sockets)
            assert not any('unfinished' in s for s in lines if 'openat' in s or 'connect(' in s)
            assert snapshot() == before
            print(case, 'OK | ouvertures', len(opens), '| socket/connect UNIX', len(sockets),
                  '| écritures fichier 0 | temporaires', 'dossier vide' if residue else 'absent')
    # Copie de test distincte, jamais l'original.
    import shutil
    with tempfile.TemporaryDirectory(dir='/dev/shm') as tmp:
        clone = Path(tmp)/'pf'
        shutil.copytree(ROOT, clone)
        (clone/'a.json').write_bytes(b'{}')
        subprocess.run([sys.executable, '-IB', str(clone/'essais.py'), 'altération'],
                       check=True, timeout=10)
    assert snapshot() == before
    for f in before:
        if f not in inputs:
            clean(f.read_bytes())
    print('Altération refusée | SHA-256 et mtime inchangés | marqueurs hors entrées absents')


if __name__ == '__main__':
    if not __debug__:
        sys.exit('Assertions nécessaires')
    if len(sys.argv) == 1:
        run()
    else:
        exercise(sys.argv[1])
