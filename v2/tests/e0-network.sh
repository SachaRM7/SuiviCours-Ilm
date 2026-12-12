#!/usr/bin/env bash
# From v2/ on Linux. Only observe the fixture run, never trace credentials.
set -eu
umask 077
trace=$(mktemp)
trap 'rm -f "$trace"' EXIT
strace -qq -f -e trace=network -o "$trace" node --test tests/adapters.test.mjs
if grep -q 'AF_INET' "$trace"; then
  echo "Unexpected IPv4/IPv6 family" >&2
  exit 1
fi
echo "adapters.test.mjs · strace -f -e trace=network · AF_INET / AF_INET6 = 0 (Unix sockets excluded)"
