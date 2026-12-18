MİRA 2.1 — TEK PAKET KURULUM

BU PAKET NE YAPAR?
- Eski siyah-mor MİRA görünümünü korur.
- Yazılı sohbeti OpenAI Responses API'ye bağlar.
- Cevapları iPhone tarayıcısının Türkçe konuşma motoruyla seslendirebilir.
- Tarayıcı destekliyorsa mikrofonla Türkçe konuşmayı yazıya çevirebilir.
- API anahtarını tarayıcıdan ayrı, sunucuda tutar.
- iPhone ana ekranına eklenebilen PWA dosyalarını içerir.

ÖNEMLİ SINIRLAR
1) ZIP kodları ve yapılandırmayı içerir; senin Replit hesabına giriş yapamaz, dosyaları hesabına yükleyemez veya senin adına uygulamayı internette yayınlayamaz.
2) Gerçek AI için OpenAI API anahtarı gerekir. ChatGPT aboneliği API bakiyesi değildir; API kullanımı ayrıca ücretlendirilebilir.
3) API anahtarını asla index.html içine, sohbete veya herkese açık dosyaya koyma.
4) iPhone'da sesli cevap cihazın sunduğu Türkçe sese bağlıdır. Kadın sesi seçimi garanti değildir; iPhone Ayarlar > Erişilebilirlik > Sesli İçerik bölümünden sesleri yönetebilirsin.
5) Mikrofonla konuşmayı yazıya çevirme Safari/iOS sürümüne göre desteklenmeyebilir. Destek yoksa mesajı klavyeyle yaz.
6) Bu sürüm sürekli, kesintisiz çift yönlü sesli görüşme (Realtime/WebRTC) değildir. Şimdilik bas-konuş/yazıya çevir ve cevapları sesli oku yaklaşımıdır.
7) Konum, takvim, hatırlatıcı, Siri ve telefon kontrolü henüz bağlanmamıştır.

REPLIT'E YÜKLEME
A) Replit'te yeni bir Node.js uygulaması/çalışma alanı oluştur.
B) ZIP'i iPhone Dosyalar uygulamasına indir ve aç. ZIP'in içindeki dosyaları proje kök dizinine yükle.
C) Shell/Console alanında:
   npm install
D) Replit > Secrets (veya Environment Variables) bölümünde:
   Key: OPENAI_API_KEY
   Value: OpenAI platformundan kendi oluşturduğun gizli API anahtarı
E) İsteğe bağlı ikinci secret:
   Key: OPENAI_MODEL
   Value: gpt-5.5
F) Run/Deploy komutuyla uygulamayı başlat. package.json içindeki komut:
   npm start
G) Replit'in verdiği HTTPS web adresini aç.
H) iPhone Safari'de Paylaş > Ana Ekrana Ekle.

İLK TEST
1) Web adresini aç.
2) Üstte "MİRA çevrimiçi" yazısını kontrol et.
3) "Merhaba MİRA" yazıp gönder.
4) 🔊 açıkken cevabı sesli okumasını dene.
5) 🎙 düğmesine bas; tarayıcı mikrofon izni isterse izin ver.

SORUN GİDERME
- "API anahtarı eksik": Secrets içine OPENAI_API_KEY ekle ve uygulamayı yeniden başlat.
- "API anahtarı geçersiz": Secret değerini kontrol et; başında/sonunda boşluk olmasın.
- "Kullanım limiti veya bakiye": OpenAI API faturalandırma ve kullanım limitini kontrol et.
- "Sunucu bağlantısı yok": Replit projesinin çalıştığını ve HTTPS adresini kontrol et.
- Mikrofon açılmıyor: iPhone Safari mikrofon iznini kontrol et; desteklenmiyorsa klavyeyi kullan.
- Ses çıkmıyor: 🔊 düğmesini aç, iPhone sessiz mod/ses seviyesini ve Ayarlar > Erişilebilirlik > Sesli İçerik ayarlarını kontrol et.

GÜVENLİK
- API anahtarını kimseyle paylaşma.
- Replit projesini herkese açık yaparsan kullanım maliyeti başkalarının istekleriyle artabilir. Paylaşımı kısıtla.
- Yayına almadan önce Replit'in güncel gizlilik, kullanım ve ücret koşullarını kontrol et.

Resmi API başlangıç: https://developers.openai.com/api/docs/quickstart
Responses API: https://developers.openai.com/api/reference/resources/responses/methods/create
