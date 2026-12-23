#!/bin/sh
set -eu

cua=/opt/OpenMausBot/resources/cua-linux-x64
[ -d "$cua" ] || exit 0

chown -R root:root "$cua"
find "$cua" -type d -exec chmod 0755 {} +
find "$cua" -type f -exec chmod 0644 {} +
chmod 0755 "$cua/cua-driver" "$cua/cua-cursor-theme"
