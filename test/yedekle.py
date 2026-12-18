# _ortak\yedekle.ps1 ile aynı iş (PowerShell betik ilkesi .ps1'i engellediği için Python karşılığı).
# python test/yedekle.py [etiket]  →  D:\Claude Code\oyunlar\_yedek\sehir-sandbox_<tarih-saat>_<etiket>.zip
import os, re, sys, zipfile, datetime
oyun = 'sehir-sandbox'
kaynak = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
etiket = re.sub(r'[^A-Za-z0-9\-]', '-', sys.argv[1] if len(sys.argv) > 1 else 'surum')
yedek = os.path.join(os.path.dirname(kaynak), '_yedek'); os.makedirs(yedek, exist_ok=True)
hedef = os.path.join(yedek, '%s_%s_%s.zip' % (oyun, datetime.datetime.now().strftime('%Y%m%d-%H%M%S'), etiket))
dosyalar = []
for kok, klasorler, adlar in os.walk(kaynak):
    klasorler[:] = [k for k in klasorler if not k.startswith('_profil_')]
    for a in adlar: dosyalar.append(os.path.join(kok, a))
with zipfile.ZipFile(hedef, 'w', zipfile.ZIP_DEFLATED) as z:
    for d in dosyalar: z.write(d, os.path.relpath(d, kaynak).replace('\\', '/'))
with zipfile.ZipFile(hedef) as z: girdi = len(z.namelist()); bozuk = z.testzip()
if girdi != len(dosyalar) or girdi == 0 or bozuk: print('HATA dogrulama tutmadi', girdi, len(dosyalar), bozuk); sys.exit(1)
print('YEDEKLENDI %s (%d dosya, %d KB)' % (hedef, girdi, os.path.getsize(hedef) // 1024))
