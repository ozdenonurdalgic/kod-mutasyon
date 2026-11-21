# bilisim.json — notlar

Biçim: `{"k","a","n","al"?,"t"}`, satır başına bir nesne. Kategoriler (t): port, unix, git, regex, kisayol, ascii, chmod, bilkavram.

## Kaynaklar
- port: IANA Service Name and Transport Protocol Port Number Registry; ilgili RFC'ler. IANA'da kayıtlı olmayan ya da başka servise kayıtlı ama pratikte yaygın portlar (3000, 5000, 5173, 6443, 8000, 8888, 9042, 9092, 9200, 25565, 51820, 1521 ...) `n` alanında "gayriresmî" diye ya da IANA'daki gerçek kaydıyla işaretlendi.
- unix: man sayfaları (POSIX, GNU coreutils, macOS). macOS'a özgü komutlar "(macOS)", Linux'a özgü komutlar "(Linux)" diye etiketlendi. `n` boş kalınca "man <komut>" yazıldı.
- git: git-scm.com/docs. Alt komutlarda `n` boşsa git-scm.com/docs/git-<komut> yazıldı.
- regex: MDN RegExp, PCRE, Python re, POSIX sınıfları. Motora özgü olanlar (JS'de yok, PCRE/Java vb.) not edildi.
- kisayol: Apple ve Microsoft destek sayfalarındaki kısayol listeleri; terminal (readline/Emacs) kısayolları. macOS tuşları ⌘⌥⌃⇧ simgeleriyle yazıldı, takma adda Cmd+... biçimi de var.
- ascii: ASCII 0–31 ve 127 kontrol karakterleri (onluk, onaltılık, ^ gösterimi), C kaçışları ve birkaç Unicode özel boşluk karakteri (bunlar "ASCII dışı" diye işaretli).

## Çakışma süzgeci (üretim betiğinde)
- bilkavram: kisaltma-*.json ve proglang.json içinde zaten bulunan anahtarlar atıldı (API, REST, DNS, TCP, JWT, SOLID, KISS, YAGNI, ACID; ayrıca LIFO, FIFO, CORS, XSS, CSRF, OWASP, MFA, SSO, RBAC, NAT, TDD, JIT, NaN, UUID, POSIX, UEFI, LLM, RAG ...). Kalan kavramlar DRY, CAP, CI/CD, BASE, Big-O ve İngilizce terimler (idempotent, race condition, deadlock ...).
- unix: proglang.json ile çakışan sh, bash gibi komutlar alınmadı. Yalnız sed ve awk istenen örnekler arasında olduğu için tutuldu. ps de tutuldu, çünkü proglang'deki PS PowerShell demek.
- Aynı `k` dosyada iki kez geçmiyor (büyük/küçük harf ayrımlı). git'teki diff ve fsck, unix'tekilerle karışmasın diye "git diff" ve "git fsck" adını aldı; git'teki HEAD ile unix'teki head ayrı kaldı.
- Uzantılarla aynı yazılan ama anlamı farklı olan komutlar tutuldu (tar, zip, less).
