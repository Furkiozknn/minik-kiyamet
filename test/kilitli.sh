#!/bin/sh
# Ortak kilidi alır, tarayıcı testini çalıştırır, kilidi her durumda bırakır.
# Kullanım: sh test/kilitli.sh <tarayici.mjs argümanları>
#       ya: sh test/kilitli.sh --multi '<argümanlar 1>' '<argümanlar 2>' ...
cd "$(dirname "$0")/.."
r=$(node test/kilit.mjs al sehir-sandbox 540)
echo "kilit: $r"
case "$r" in
  *ALINDI*)
    if [ "$1" = "--multi" ]; then shift; for a in "$@"; do eval "node test/tarayici.mjs $a"; echo "çıkış kodu: $?"; done
    else node test/tarayici.mjs "$@"; echo "çıkış kodu: $?"; fi
    node test/kilit.mjs birak sehir-sandbox ;;
  *) echo "KILIT ALINAMADI" ;;
esac
