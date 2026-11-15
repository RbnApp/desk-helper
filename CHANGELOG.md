# Desk Helper · Sürüm notları

Sürüm kuralı: X.Y.Z, her basamak 0–9 (0.3.9 → 0.4.0, 0.9.9 → 1.0.0; 0.3.9'a kadar sıfırsız sayıldı). Her sürüm git'te `vX.Y.Z` etiketiyle işaretlenir.
GitHub'da yayımlanınca sürüm notu olarak bu dosyadaki ilgili bölüm kullanılır; uygulama güncellemeyi sorarken bu notu gösterir.

## 0.4.7 · 2026-11-15

**Yeni**
- Uygulama kendi önbelleğini kendisi temizliyor. Web panellerinin ve tarayıcı profillerinin önbelleği (HTTP önbelleği, kod önbelleği, Service Worker CacheStorage) hiç budanmadığı için veri klasörü 4,9 GB'a kadar şişebiliyordu. Artık açılışın ardından (pencere açıldıktan sonra, kullanıcıyı bekletmeden) bir kez, ayrıca çalışırken toplam önbellek 500 MB'ı aşınca otomatik temizleniyor. Çerezler, girişler, localStorage, IndexedDB ve ayarlar silinmiyor; hesaplar açık kalıyor.
- Ayarlar › Bellek sekmesinde önbelleğin güncel boyutu ve "Önbelleği temizle" düğmesi.
- Kullanılmayan panel ve tarayıcı sekmeleri askıya alınıyor: etkin olmayan, dokunulmayan, sessiz ve yazılmış formu olmayan web paneli ya da arka plan tarayıcı sekmesi (varsayılan 15 dk, Ayarlar › Bellek'ten 10/15/30/60 dk ya da kapalı) belleği boşaltır; adres ve başlık kalır, 💤 işaretli yere tıklayınca yeniden yüklenir. WhatsApp, Telegram, Instagram, X, ses çalan sayfa ve etkin panel hiçbir zaman askıya alınmaz. Kaydedilmemiş form verisi kaybolabileceği için işaret ve uyarı gösterilir.
- Ayarlar › Bellek: "Düşük bellek modu" (ekran kartı hızlandırmasını kapatır, açılışta uygulanır, değişiklik için Desk Helper'ın yeniden başlatılması gerekir).
- Web sayfalarının kamera ve mikrofon isteği varsayılan olarak reddedilir; Ayarlar › Bellek'ten "Her site için sor" ya da "İzin ver" seçilebilir (WhatsApp Web görüntülü/sesli arama için gerekir).
- Sistem paneli yalnız görünürken çalışır: panel gizli ya da küçültülmüşken ölçüm döngüleri (PowerShell, nvidia-smi, saat, telemetri) durur, görünür olunca yeniden başlar. Hava durumu bölümü gizliyken 15 dakikalık yenileme zamanlayıcısı da çalışmaz.
- Süreç türü bazlı bellek ölçümü açılışta, 30 dakikada ve 3 saatte yerel `bellek-olcum.log` dosyasına yazılır (yalnız sayılar).

## 0.4.6 · 2026-11-06

**Yeni**
- Ayarlar penceresinde Kısayollar artık ayrı sekme: sıra Ayarlar · Kısayollar · Bellek · Yenilikler · Hakkında. Liste tek kısayol tablosundan türer (ad, tuş, kapsam, durum); küresel tuşların gerçek durumu (çalışıyor, alınamadı, yedek tuş) görünür.
- Web panellerinde Chrome ile aynı yenileme: F5 / Ctrl+R normal, Ctrl+Shift+R önbelleksiz yeniden yükleme (panel ve sağ tık menüsünde de var).

**Düzeltilen**
- Siteye kaydedilen renk teması sayfada uygulanmıyordu. Sebep, uygulamanın kendi koyu temasını bütün web sayfalarına da bildirmesiydi; artık uygulama teması yalnız kendi arayüzünde kalıyor, siteler kendi renk tercihini kullanıyor.
- Video duraklatılınca ortada çıkan yuvarlak duraklatma işareti başka sekmeye geçince de görünüyordu; artık gizli sekmede görünmüyor.
- Hakkında sekmesinin içeriği pencerede dikey ve yatay ortalandı; Ayarlar penceresi beş sekmede de aynı boyutta açılıyor.

## 0.4.5 · 2026-11-01

**Yeni**
- Sistem panelindeki hava durumu artık Shift+F8 ile açılıp kapanıyor: panel kapalıysa açılır, açıkken bölümü gösterir ya da gizler; seçim yeniden açılışta korunur. Tuş başka bir program tarafından kullanılıyorsa Shift+F7 denenir, ikisi de olmazsa Ayarlar durumu söyler.
- Bütün klavye kısayolları tek tabloda toplandı (`src/shared/shortcuts.js`); ana pencere, paneller ve ekran görüntüsü aynı tablodan okuyor. README'deki Kısayollar tablosu bu tablodan üretiliyor (`npm run shortcuts:doc`), elle yazılmıyor.

**Düzeltilen**
- Ayarlar penceresi sekmeler arasında büyüyüp küçülüyordu; artık tek boyutta açılıyor (560×640) ve uzun içerik pencerenin içinde kayıyor. Notlar klasörünün yolu ile Değiştir / Varsayılan / Klasörü aç düğmeleri bitişikti; aralarına boşluk kondu, aynı hizada duruyorlar.
- Ekran görüntüsü kısayolu açılışta başka bir program ya da Desk Helper kopyası tarafından tutulduysa sessizce devre dışı kalıyordu. Artık kısa aralıklarla yeniden deneniyor; alınamazsa Ayarlar'da tuşun adı ve nedeni yazıyor, görüntünün 📷 düğmesinden de alınabildiği söyleniyor.
- Hava durumu kısayolu açılışta alınamazsa sessiz kalınmıyor: yedek tuş deneniyor, olmazsa Ayarlar'da durumu görünüyor.
**Düzeltilen**
- Güncelleme yarıda kaldığında uygulama bir daha açılmıyor, masaüstü kısayolu kayboluyor ve hiçbir bilgi verilmiyordu. Artık güncelleme başlamadan önce tüm pencereler ve yardımcı süreçler kapatılıp gerçekten kapandığı ölçülüyor; uygulama kapandıktan sonra kurulum bir sebeple çökerse (antivirüs, kilitli dosya, beklenmeyen hata) ayrı bir bekçi süreç Desk Helper'ı yeniden açıyor. Sonraki açılışta sürüm değişmemişse "Güncelleme tamamlanamadı" penceresi çıkıyor, elle kurulum bağlantısı veriliyor ve eksik masaüstü / Başlat menüsü kısayolları yeniden oluşturuluyor. Güncelleme adımları veri klasöründeki `update.log` dosyasına yazılıyor (sürüm, adres, hata; kişisel bilgi yok).

## 0.4.4 · 2026-11-02

**Yeni**
- Ayarlar > Hakkında'da “Geri bildirim gönder” düğmesi: hata ya da öneriniz varsayılan tarayıcıda GitHub'ın yeni issue sayfasında açılır; sürüm ve Windows sürümü hazır yazılı gelir. Başka hiçbir bilgi (kimlik, makine adı, dosya yolu, ayar, log) gönderilmez.

**İyileştirilen**
- Sistem panelinde hava durumu şehri artık listeden seçiliyor. Türkiye'nin 81 ili uygulamada hazır; yazdıkça eşleşenler çıkıyor ("ant" yazınca Antalya; Türkçe harf, plaka ve bilinen adlar da olur: "igdir", "07", "Antakya"). Tıklayarak ya da ok tuşları ve Enter ile seçiliyor. Listede olmayan yurt dışı şehirler internetten aranıyor.
- Masaüstü bileşenleri (sistem paneli ve klasör kutuları) artık uygulamanın temasını ve seçtiğiniz tema rengini kullanıyor; sabit mor/lavanta renkler kalktı, renk değiştirilince bileşenler beklemeden güncelleniyor. Yeni klasör kutusu da tema rengiyle açılıyor (kayıtlı kutu renkleri aynen kalır).
- Klasör kutusu menüsü artık kesilmiyor: Renk alt menüsünde renkler renkli nokta ve adlarıyla, Simge alt menüsünde simgeler adlarıyla listeleniyor; uzun listeler ok tuşlarıyla kaydırılabiliyor.

**Düzeltilen**
- YouTube panelinde video açılırken sayfa donuyor, iskelette kalıyordu. Sebep reklam engelleyicinin sayfaya enjekte ettiği betiklerdi; engelleyici tümüyle kaldırıldı (Ayarlar'daki seçenek de kalktı). YouTube artık engelleyicisiz, normal açılıyor.
- Klasör kutuları artık programların gerçek simgelerini gösteriyor: kısayolda seçilmiş özel .ico, Steam/oyun .url simgeleri ve hedef programın kendi simgesi okunuyor (önceden aynı türdeki kısayollar hep aynı genel simgeyi alıyordu).
- Ses çalan panel artık uyutulmuyor: şarkılar arasındaki sessizlikte, ara belleğe alma sırasında ya da çok sessiz bölümlerde panel kapanıp ses kesilmiyor, sekmeye dönünce sayfa yeniden yüklenmiyor. Sessiz panel eskisi gibi uyutulup belleği boşaltılıyor.
- Masaüstü kutusu ve sistem panelinin kart gölgesi pencereye sığmayıp kırpılıyor, kart çevresinde kirli bir pus bırakıyordu; gölge kaldırıldı, kart dışı tam şeffaf.

## 0.4.3 · 2026-10-31

**Yeni**
- Masaüstünde Sistem paneli (üst çubuktaki 📊 menüsünden açılıp kapanır): Desk Helper'ın dışında, masaüstünde ayrı duran
  çerçevesiz panel. Saat ve tarih, bilgisayarın açık kalma süresi, hava durumu (şehir seçilir; Open-Meteo, hesap
  gerekmez), telemetri (işlemci, RAM, ekran kartı ve video belleği, NVIDIA kartlarda sıcaklık / güç / fan, ağ, disk
  okuma-yazma, diskler), en yoğun işlemler (RAM'e ya da işlemciye göre), sistem ve donanım bilgisi (kasa, fan gibi
  algılanamayan parçalar elle eklenebilir). Her bölüm ^ ile katlanır, ⚙ menüsünden gizlenir.
  Konum ⚙ menüsünden: sağ, sol, üst ya da alt kenar (üst/altta bölümler yan yana dizilir) veya serbest (başlıktan
  sürüklenir); birden çok ekranda hangi ekranda duracağı seçilir. Diğer pencerelerle: ekrandan yer ayırsın (görev
  çubuğu gibi; büyütülen pencereler panelin kenarında durur, tam ekran oyun/video açılınca üstte kalmaz), her zaman
  üstte ya da pencerelerin arkasında. Desk Helper simge durumundayken de görünür; açık bırakılırsa Desk Helper
  yeniden açılınca yine açılır. Panel kapalıyken hiçbir ölçüm yapılmaz.
- Masaüstü klasör kutuları (📊 > "Yeni klasör kutusu…"): masaüstünde, bir klasörün içindekileri (kısayollar, dosyalar,
  resimler) kendi simgeleriyle gösteren kutu; tıklayınca açar. Kutu gerçek klasöre bağlı: Gezgin'de eklenen ya da
  silinen dosya kutuda hemen görünür; kutuya sürükleyip bırakılan program ya da dosya için klasöre kısayol eklenir.
  Öğeler sürüklenerek sıralanır; sağ tıkla aç, klasörde göster, yeniden adlandır, sil. Kutunun adı (çift tık), simgesi,
  rengi ve bağlı klasörü ⚙'dan değişir; başlığından sürüklenir, kenarından boyutlanır, ^ ile başlığa kadar katlanır
  (ok yerinde kalır). Kutular varsayılan olarak pencerelerin arkasında durur, istenirse her zaman üstte.
  📊 menüsünden Sistem paneli ve her kutu ayrı ayrı açılıp kapanır.
- Tarayıcıda yakınlaştırma, Chrome'daki gibi: Ctrl + fare tekerleği, Ctrl +, Ctrl − ve Ctrl 0 (sıfırla). Oran %100
  değilken adres çubuğunda 🔍 ve yüzde görünür; tıklayınca yakınlaştır / uzaklaştır / sıfırla. Oran site başına
  hatırlanır (aynı sitenin diğer sekmeleri de aynı oranla açılır).

**Değişen**
- Üst çubuğun sağı: üstte yalnızca "＋ Sekme", altında solda 📷 (ekran görüntüleri), sağda 🔔 (bildirimler).
  "＋ Çalışma alanı" düğmesi kaldırıldı; yeni çalışma alanı, Favoriler'in altındaki çalışma alanı seçicinin menüsünden.
- Instagram Reels'te fare tekerleğiyle küçük bir hareket bir sonraki (ya da önceki) reele geçer, YouTube Shorts'taki
  gibi. Bir tekerlek hareketi tek reel geçer. Yorumlar gibi içteki küçük alanlar normal kayar.
- Sekmelerde tek simge: bir sekmede kaç panel açık olursa olsun yalnızca bir simge görünür, aynı simge tekrar etmez
  (3 YouTube açıkken 3 YouTube simgesi çıkmıyor). Sekmede WhatsApp, Telegram ya da Instagram varsa onun simgesi (bu
  sırayla), yoksa ilk panelin simgesi. Açık panellerin hepsi sekmenin üstüne gelince listelenir.

**Düzeltilen**
- Ekran görüntüsü alınınca liste yine 0.4.0'daki gibi sağ altta kendiliğinden açılıyor (0.4.1'de elle açmak
  gerekiyordu). Ekran görüntüleri şeridi artık hep görünmüyor: görüntü alınınca ya da üstteki 📷 ile alt çubuğun sağ
  köşesinde çıkar, ✕ ile tamamen kapanır. Ok yalnızca listeyi açıp kapatır, şerit yerinde kalır.
- YouTube reklam engelleme baştan düzenlendi (tarayıcılardaki uBlock Origin'in yöntemi). Reklamlar artık ileri
  sarılmıyor ya da sessize alınmıyor: reklam engelleyicinin listesindeki YouTube betikleri, sayfanın kendi kodu
  çalışmadan önce video bilgisinden reklam kısmını çıkarıyor, reklam oynatıcıya hiç ulaşmıyor. Reklam istekleri yine
  kesiliyor, reklam alanları yine gizleniyor. Kural listesi artık haftada bir değil her gün güncelleniyor.
- YouTube videolarının açılmayıp donması (0.4.1'de de sürüyordu). Bu betikler önceden sayfa açıldıktan sonra geç
  ekleniyordu ve oynatıcı yarı değiştirilmiş bilgiyle kalıp donuyordu.
- Güvence: bir YouTube videosu yine de 12 saniye boyunca oynamazsa (sürekli yükleniyor ya da hata veriyor), o panelde
  reklam engelleyici kapatılıp sayfa kendiliğinden yeniden yüklenir ve "Video oynamadı; bu YouTube panelinde reklam
  engelleyici kapatıldı" notu çıkar. Uygulama yeniden açılınca engelleyici o panelde yine açık olur.

## 0.4.2 · 2026-10-31

**Değişen**
- Ekran görüntüleri yine 0.4.0'daki gibi küçük bir şerit: "📷 Ekran görüntüleri (sayı) ＋ 📂 ⌃ ✕". Artık alt çubuğun
  sağ köşesinde duruyor; sekmelerin ve panellerin üstüne binmiyor. Ok düğmesine ya da başlığa basınca görüntüler şeridin
  hemen üstünde açılır. Ok hep aynı yerde durur, yalnızca yönü döner (kapalıyken yukarı, açıkken aşağı). ✕ listeyi kapatır.
  Üst çubuktaki 📷 düğmesi de listeyi açıp kapatır.

## 0.4.1 · 2026-10-31

**Yeni**
- Resim işaretleme: ekran görüntüleri panelinde görüntünün üstündeki ✏️ ile ya da fotoğraf görüntüleyicide "✏️ İşaretle"
  ile açılır. Kalem, vurgu (fosforlu kalem), ok, kutu, daire, yazı ve bulanıklaştır (seçilen yer okunamayacak şekilde
  kareli olur; kişisel bilgileri gizlemek için). 6 renk, 3 kalınlık; Shift ile tam kare / tam daire. Geri al (Ctrl+Z),
  yinele (Ctrl+Y), panoya kopyala (Ctrl+C), kaydet (Ctrl+S). Asıl resim bozulmaz: yanına "<ad> (işaretli).png" olarak
  kaydedilir. Kaydetmeden kapatırken sorar. Kısayollar: P kalem, H vurgu, A ok, R kutu, E daire, T yazı, B bulanıklaştır.
- Fotoğraf görüntüleyicide hareketli fotoğraflar: telefonla çekilen "hareketli fotoğraf"larda (Samsung, Google Pixel ve
  benzerleri; JPEG'in içinde kısa bir video olur) sol üstte Windows Fotoğraflar'daki gibi "HAREKET" düğmesi çıkar.
  Basınca kısa video resmin üstünde bir kez oynar, bitince fotoğrafa döner (oynarken yeniden basınca durur). Yanındaki
  🔇 / 🔊 sesi açar-kapatır, seçim hatırlanır. Hareketli olmayan fotoğraflarda düğme görünmez.

**Değişiklikler**
- Daha hızlı açılış, daha az bellek: uygulama açılınca yalnızca açık olan sekmedeki web sayfaları yüklenir; diğer
  sekmelerdekiler o sekmeye ilk geçtiğinde, kaldıkları adresle açılır. WhatsApp, Telegram, Instagram ve X bildirimleri
  kaçırmamak için her zaman hemen yüklenir. Kullanım sırasında hiçbir sayfa kapatılmaz ya da yenilenmez.
- Ekran görüntüleri paneli görüntüleri küçük önizlemeyle gösterir (önceden her biri tam boyutta açılıyordu, panel açıkken
  bellek harcıyordu). Sürükleyip bırakınca, kopyalayınca ve açınca yine tam boy dosya gider.
- Düzen kaydı hafifledi: kaydedilecek bir şey değişmediyse diske hiç yazılmaz (önceden tarayıcıda her sayfa başlığı
  değiştiğinde bütün düzen yeniden yazılıyordu), dosya da daha küçük.
- WhatsApp, Telegram, Instagram, X, YouTube ve Tarayıcı kısayollarının simgesi sabit, her zaman kendi simgeleri:
  sağ tıkta "Simgeyi değiştir" yok, Düzenle'de simge alanı yok; önceden değiştirilmişse kendi simgesine döner. Diğer
  kısayollarda Düzenle'deki emoji artık "Simgeyi değiştir"de seçilenle aynı görünür (önceden ikisi farklı simge
  gösterebiliyordu).
- Kısayol çubuğunda sağ tık > "Üst çubuktan kaldır": kısayolu kaldırmak için artık Düzenle'ye girmek gerekmiyor.
  WhatsApp, Telegram, YouTube ve Tarayıcı sabit: sağ tıkta kaldır seçeneği, Düzenle'de "Sil" yok. Önceden silinmişlerse
  bir sonraki açılışta yerlerine geri gelirler.
- Medya oynatıcının üst çubuğu yenilendi: solda "Dosya", "Oynatma" ve "Görünüm" menüleri, tam ortada ⏮ ⏹ ▶/⏸ ⏭
  düğmeleri. Dosya: dosya ekle, YouTube linki ekle, IPTV listesi aç, listeyi temizle, varsayılan programda aç. Oynatma:
  oynat/duraklat, durdur, önceki/sonraki, 5 sn geri/ileri, hız, listeyi tekrarla ve ses (kapat/aç, azalt, artır).
  Görünüm: tam ekran, yan listeyi göster, Dosyalar / TV kanalları. Menülerde kısayol tuşları da yazıyor. Hız, tekrar, TV
  ve liste düğmeleri sağda kaldı; panel daralınca gizlenir (hepsi menülerde var).
- Medya oynatıcıda sağdaki liste "Dosyalar" ve "TV" sekmelerinde artık aynı genişlikte: sekme değiştirince oynatıcı ve
  liste sağa sola kaymaz. Dosyalar listesi TV'deki kadar genişledi, alttaki "＋ Medya ekle" ve "Listeyi temizle" de rahat sığar.
- Desk Helper açıkken yeniden çalıştırılınca (masaüstü simgesi, Başlat menüsü…) ikinci kopya açılmaz; zaten açık olan
  pencere küçültülmüşse ya da arkadaysa öne gelir ve "Desk Helper zaten açık" notu çıkar. Önceden de ikinci kopya
  açılmıyordu ama pencere sessizce öne geliyordu.
- Kısayol çubuğu sadeleşti, kısayollara daha çok yer kaldı: solda ⭐ Favoriler'in hemen altında çalışma alanı seçici
  (önceden üstte sekmelerin solundaydı, artık sekmelere de daha çok yer var); sağda "＋ Sekme" ile "＋ Çalışma alanı"
  alt alta, 📷 ekran görüntüleri ile 🔔 bildirimler alt alta.
- Ekran görüntüleri paneli artık panellerin üstünde sürekli açık durmaz: alt çubukta "Ekle"nin sağındaki 📷 Ekran
  görüntüleri düğmesine (ya da üstteki 📷'a) tıklayınca hemen üstünde açılır, dışarı tıklayınca kapanır. Yeni görüntü
  alınınca panel açılmaz; "kaydedildi ve panoya kopyalandı" notu çıkar ve 📷 düğmesi kısaca yanıp söner.
- Web panellerinde ve tarayıcıda bağlantıya sağ tık > "Dış tarayıcıda aç": bağlantı Windows'un varsayılan tarayıcısında
  açılır. Bağlantı dışında sağ tıkta "Sayfayı dış tarayıcıda aç" da var.

**Düzeltmeler**
- WhatsApp bildirimine tıklayınca hiçbir şey olmuyordu: WhatsApp Web bildirimlerini artık sayfadan değil arka plan
  betiğinden (service worker) gösteriyor, bu bildirimlerin tıklaması Desk Helper'a ulaşmıyordu. Bu tür bildirimler artık
  sayfanın kendi bildirimi olarak gösteriliyor: tıklayınca Desk Helper öne gelir (küçültülmüşse geri gelir), WhatsApp'ın
  sekmesine geçer ve paneli seçer. Aynı düzeltme bildirim gösteren diğer siteler için de geçerli.
- YouTube videolarının hiç açılmayıp sürekli donması düzeldi. 0.4.0'daki güçlendirilmiş reklam engelleyici, reklamı
  videonun kendisine gömülü gelen videolarda oynatıcının reklam bilgisini siliyor ve reklamın sonuna atlıyordu; oynatıcı
  bu yüzden takılıyordu. Artık video bilgisine dokunulmuyor; reklam yine kesiliyor, kesilemeyen reklam sessize alınıp
  16 kat hızlı geçiliyor ve "Atla" çıkınca basılıyor.

## 0.4.0 · 2026-10-24

**Yeni**
- Ekran görüntüsü: Shift+PrintScreen (Desk Helper arka plandayken de çalışır) ya da kısayol çubuğunun sağındaki 📷 >
  ＋ ile. Ekran donar, istediğin alanı fareyle seçersin; tüm ekran için Enter ya da çift tık, vazgeçmek için Esc ya da
  sağ tık. Görüntü Resimler\Screenshots\Desk Helper klasörüne kaydedilir ve panoya da kopyalanır (hemen yapıştırılabilir).
  Sağ altta açılan küçük panelde son görüntüler önizlemeyle listelenir: görüntüyü tutup başka bir programa (WhatsApp,
  Word, klasör…) sürükleyip bırakabilirsin; üstüne gelince 📋 panoya kopyala, 📂 klasörde göster, 🗑 sil (Geri Dönüşüm
  Kutusu'na). Çift tık görüntüyü açar. Panel küçültülüp kapatılabilir, 📷 ile yeniden açılır.

**Düzeltmeler**
- WhatsApp'ta yazarken mesaj geldikçe uygulamanın zıplaması düzeldi: sekmedeki okunmamış sayısı sekmeyi genişletiyordu,
  sekmeler ikinci satıra taşınca altındaki her şey aşağı kayıyordu. Sayı artık sekmenin köşesinde küçük bir rozet; sekmeler
  ve paneller yerinden oynamaz. Sayı değişmedikçe hiçbir şey yeniden çizilmez.
- Başka sekmede uzun süre kalan sayfalar (YouTube vb.) artık kapatılıp yenilenmez. 0.3.9'da bellek için gelen "uyutma"
  varsayılan olarak 15 dakikada açıktı; artık kapalı ve 0.3.9'da 15 dakikada kalanlarda da kapatıldı. İstersen
  Ayarlar > 📊 Bellek'ten yine açılabilir. Uygulama kapatılıp açılınca sayfaların kaldığı yerden açılması aynen sürüyor.
- YouTube reklam engelleyici güçlendirildi: 0.3.9'da video reklamları çıkmaya devam ediyordu, çünkü YouTube reklamları
  videonun kendi bilgisiyle birlikte gönderiyor. Artık reklam bilgisi sayfaya ulaşmadan siliniyor; yine de bir reklam
  başlarsa sessize alınıp hemen atlanıyor. Ana sayfadaki ve önerilerdeki reklam kutuları ile "reklam engelleyici
  kullanıyorsun" uyarısı da gizleniyor.

## 0.3.9 · 2026-10-22

**Yeni**
- Çalışma alanları: birbirinden ayrı, her biri kendi sekmeleri ve panel düzeniyle sıfırdan başlayan alanlar (ör. İş, Ev,
  Müşteriler). Kısayol çubuğunun sağındaki "＋ Çalışma alanı" ile yenisi açılır; üstte sekmelerin solundaki 🗂 düğmesinden
  alanlar arasında geçilir, ad değiştirilir ya da silinir (Ctrl+Alt+1…9 ile de geçilir). Kısayollar, favoriler, alt çubuk,
  yer imleri, şifreler, tarayıcı profilleri ve ayarlar tüm alanlarda ortak. Mevcut düzenin "Çalışma alanı 1" olarak kalır;
  yükseltmeden önce yedeği alınır. Kapatıp açınca alanlar ve en son hangisinde olduğun hatırlanır.
- Medya oynatıcıda IPTV: 📺 düğmesi ya da listedeki "TV" sekmesi ile IPTV sağlayıcının verdiği M3U / M3U8 listesi
  (adres ya da .m3u dosyası) eklenir. Kanallar logo ve adlarıyla listelenir; grup seçimi, arama ve ★ favori kanallar var,
  20 bin kanallık listede de akıcı. HLS (.m3u8), MPEG-TS (.ts ve uzantısız canlı yayınlar) ve mp4/mp3 yayınları oynar;
  listedeki User-Agent / Referer ayarları kullanılır. Yayın koparsa kendiliğinden yeniden bağlanır; açılmayan kanalda
  nedeni (ör. "HTTP 404", "biçim desteklenmiyor") ve Tekrar dene / Sonraki kanal. N/P ya da ⏮⏭ ile kanal değişir. Liste
  saklanır, ⟳ ile yenilenir; son izlenen kanal açılışta seçili gelir. Desk Helper kanal sağlamaz. MPEG-2 görüntü ve
  AC-3 ses kullanan kanallar oynatılamaz (oynatıcının desteklemediği biçimler).
- Ayarlar > 📊 Bellek: Desk Helper'ın ne kadar bellek kullandığını ve bunun hangi panelden geldiğini (WhatsApp, Telegram,
  tarayıcı, YouTube…) gösterir.
- Görünmeyen sekmelerdeki web panelleri uyutulur: başka sekmede 15 dakika (ayarlanabilir: kapalı, 5, 15, 30, 60 dk) açılmayan
  web ve tarayıcı panelleri kapatılıp belleği boşaltılır; sekmesine geçince kaldığı adresle yeniden açılır. WhatsApp,
  Telegram, Instagram, X ve ses çalan sayfalar uyutulmaz. Bellek sekmesindeki "Şimdi uyut" ile hemen de yapılabilir.
- YouTube'da reklam engelleyici: hesap gerekmez. YouTube panelinde ve tarayıcıda açılan youtube.com sayfalarında reklam
  ve izleme istekleri kesilir, reklam alanları gizlenir; diğer sitelere dokunulmaz. Ayarlar'daki "YouTube'da reklamları
  engelle" ile kapatılabilir. Kural listesi haftada bir kendiliğinden güncellenir; YouTube değişiklik yaptıkça arada reklam
  sızabilir.

**Değişiklikler**
- Windows Görev Yöneticisi'nde uygulama artık "Desk Helper" adıyla görünür (önceden açıklama metni yazıyordu).
- "＋ Sekme" ve 🔔 bildirimler kısayol çubuğunun en sağına taşındı (sırayla ＋ Sekme, ＋ Çalışma alanı, 🔔). Pencere
  yerleşim düğmeleri üstte kaldı.
- Medya oynatıcıda ses ayarı artık yana değil, ses düğmesinin üstünde dikey açılır: üzerine gelince açılır, kaydırıcıya
  geçerken kapanmaz, yüzdeyi gösterir; düğmeye tıklayınca sessiz, tekerlekle ±%5, klavyede M. Tam ekranda da aynı düğme
  çalışır (tam ekran artık ses düğmesiyle birlikte oynatıcıyı büyütür; çift tık ve F de öyle).
- Tarayıcıda "Kayıtlı şifreler…" ve "Bu sitenin çerezlerini temizle…" artık yalnızca sağdaki ⋮ menüsünde. Profil menüsünden
  ve adres çubuğunun yanındaki 🍪 düğmesinden kaldırıldı (profil menüsü yalnızca profil seçimi içindir).
- Fotoğraf görüntüleyicide sol üstteki 📂 düğmesinde artık "Dosya aç" yazıyor (önceden yalnızca simgeydi).
- Medya oynatıcıda oynatma listesinin altında "＋ Medya ekle" ve "🗑 Listeyi temizle" düğmeleri var; liste uzayınca da
  altta sabit kalırlar. Başlıktaki küçük 🗑 düğmesi bunun yerine kaldırıldı.
- Medya oynatıcıda video duraklatılınca ortada YouTube'daki gibi ⏸ işareti çıkar, oynatınca büyüyerek kaybolur. Tam
  ekranda da görünür; ses dosyalarında gösterilmez.
- Medya oynatıcıda YouTube: "＋ Medya ekle" > "YouTube linki…" (ya da panodaki linkle Ctrl+V, ya da linki oynatıcıya
  sürükleyerek) bir YouTube videosu eklenir ve oynatıcının içinde YouTube'un kendi gömülü oynatıcısıyla oynar.
  Oynatma listesi linki eklenince içindeki videolar (en çok 200) sağdaki listeye adlarıyla gelir ve sırayla oynar;
  yerel dosyalarla aynı listede karışık durabilir, ⏮⏭, tekrar, hız ve kaldığı yer hatırlama çalışır. Sahibi YouTube
  dışında oynatılmasını kapatmış videolarda nedeni ve "YouTube'da aç" düğmesi çıkar. YouTube'un otomatik "Mix"
  listeleri listelenemez; video indirilmez, YouTube hesabı gerekmez.

**Düzeltmeler**
- Uygulama ya da bilgisayar kapatılıp açılınca sayfalar en son kalınan yerden açılır. YouTube panelinde başka videolara
  geçince adres hatırlanmıyordu ve açılışta ilk açılan video geliyordu (YouTube sayfayı yenilemeden adres değiştirdiği
  için). Ayrıca kapatmadan hemen önce yapılan son gezinti kaydedilmeden kalabiliyordu; artık kapanırken de kaydedilir.
- Sağ tıkla yapıştırma: başka bir programdan kopyalanan yazı sağ tık > Yapıştır ile YouTube'a, web panellerine ve not
  defterine yapıştırılamıyordu (yalnızca adres çubuğundaki "Yapıştır ve git" çalışıyordu). Kes / Kopyala / Yapıştır artık
  doğrudan pano üzerinden çalışır.

## 0.3.8 · 2026-10-19

**Yeni**
- Medya oynatıcı: Kısayol ekle > "Medya oynatıcı" ile Desk Helper'ın içinde ses ve video paneli. Dosya ekle ya da sürükle-bırak;
  oynatma listesi, önceki/sonraki, listeyi tekrarla, hız (0,5×–2×), ses, tam ekran; klavye: boşluk, ←/→ 5 sn, ↑/↓ ses, F, N/P.
  Liste, kaldığın yer ve ses düzeyi hatırlanır. mp4, webm, mkv (H.264/VP9), mp3, m4a, wav, ogg, flac çalar. Dosya gezgininde
  ses/video dosyasına çift tık ya da sağ tık > Birlikte aç > "Medya oynatıcı". Oynatılamayan dosyada (ör. eski avi/xvid) açık bir mesaj, sonrakine geç
  ve son çare "Varsayılan programda aç".
- Fotoğraf görüntüleyici: Kısayol ekle > "Fotoğraf görüntüleyici" ile Desk Helper'ın içinde resim paneli. jpg, png, gif,
  webp, avif, bmp, ico, svg açar; hareketli gif/webp/apng oynar. ←/→ (ya da kenardaki oklar) aynı klasördeki diğer resimlere
  geçer, sayaç "3 / 27" gösterir, sonda başa döner. Tekerlekle imlecin olduğu yere yakınlaştır, sürükleyerek kaydır, çift tık
  sığdır / gerçek boyut; ⤢ sığdır, 1:1, sola/sağa döndür, tam ekran. Klavye: +/−, 0, 1, R, F, Home/End. Sürükle-bırak ile açılır;
  dosya gezgininde resme çift tık ya da sağ tık > Birlikte aç. Son açılan resim ve döndürme hatırlanır. Açılamayan dosyada
  mesaj ve "Varsayılan programda aç".
- Dosya gezgininde "Birlikte aç ▸": sağ tıkta yana açılan listede Varsayılan program, Fotoğraf görüntüleyici, Medya oynatıcı
  ve Not defteri. Dosya türüne uymayan seçenek görünür ama soluk ve tıklanamaz (videoda Fotoğraf görüntüleyici, resimde Medya
  oynatıcı gibi). Klavyede → alt menüyü açar, ← kapatır.

**Değişiklikler**
- Dosya gezgininde çift tık: resimler Fotoğraf görüntüleyicide, ses ve video Medya oynatıcıda (uygulamanın içinde) açılır.
  Metin dosyaları yine Not defterinde, diğerleri (html, pdf…) Windows'taki varsayılan programda.
- Desk Helper artık MIT lisanslı açık kaynak (LICENSE dosyası).
- Ayarlar > Yenilikler artık yalnızca kurulu sürümün notlarını gösterir; önceki sürümler için en altta GitHub'daki
  sürümler sayfasına bağlantı var.
- Uygulamanın GitHub deposu github.com/RbnApp/desk-helper adresine taşındı; güncellemeler ve Hakkında'daki bağlantı
  yeni adresi kullanır (eski adres de yönlendirdiği için eski sürümler güncellemeyi bulmaya devam eder).

**Düzeltmeler**
- Tarayıcıda Masaüstü / Tablet / Mobil görünüm artık her sekmede ayrı: seçim yalnızca açık olan sekmeye uygulanır, diğer
  sekmeler etkilenmez. Yeni sekme masaüstü görünümüyle açılır; her sekmenin seçimi kapatıp açınca da korunur.

## 0.3.7 · 2026-10-17

**Değişiklikler**
- WhatsApp, Telegram, Instagram ve X zaten açıksa kısayola ya da alt çubuktaki simgeye tıklamak yeni panel açmaz, açık
  paneline götürür. YouTube, tarayıcı, not defteri, dosyalar ve programlar eskisi gibi her tıklamada yeni panel açar.
  Kısayola sağ tık > "Yeni panelde aç" ile yine ikinci bir panel açılabilir; "Birden fazla açılabilir" ile her kısayol
  için bu davranış değiştirilebilir.
- Desk Helper açıkken kısayoldan yeniden başlatılınca ikinci kopya açılmaz (zaten böyleydi); artık açık pencere küçültülmüş
  olsa da kesin olarak öne gelir.
- Dosya gezgini açık klasördeki değişiklikleri kendiliğinden gösterir: başka bir programın (ör. bir yapay zekâ ajanının)
  yazdığı rapor, silinen ya da yeniden adlandırılan dosyalar klasörden çıkıp girmeden görünür. Araç çubuğunda ⟳ Yenile
  düğmesi; F5 de çalışır.
- Paneli yeni sekmede tek başına aç: panel başlığındaki ⤢ düğmesi (ya da başlığa sağ tık) paneli kendi sekmesine taşır,
  tam boy okursun. Tarayıcı panelinin sekmeleri ve oturumları korunur.
- X, WhatsApp, Telegram ve Instagram'da bir linke Ctrl+tık ya da orta tık yapınca (veya sağ tık > Yeni sekmede aç) link
  yeni sekmede tam boy tarayıcıda açılır. Normal tık eskisi gibi yanına tarayıcı paneli açar.
- Tarayıcıda ⋮ menüsü: profil düğmesinin yanında; Geçmiş, yer imine ekle, kayıtlı şifreler, çerez temizleme ve profil.
- Tarayıcı geçmişi: ⋮ > Geçmiş sayfanın sağında açılır. Günlere göre gruplu ziyaretler, arama, tek tek silme ve
  "Geçmişi temizle"; tıklayınca o sekmede açılır. Her profilin geçmişi ayrıdır, gizli pencere geçmiş tutmaz.
- Yeni uygulama simgesi ve logo: panellerden oluşan bir "D"; görev çubuğunda, kurulumda, sol üstte ve Hakkında'da.
- Sayfa kaynağını görüntüle: tarayıcıda sağ tık ya da Ctrl+U; kaynak yanındaki sekmede satır numaralı açılır.
- Tarayıcıda Masaüstü / Tablet / Mobil görünüm: ⋮ menüsünün yanındaki 3 simgeyle seçilir. Tablet ve mobilde sayfa o
  genişlikte ortada açılır ve site kendini tablet ya da telefonda sanıp mobil sürümünü verir. Seçim her tarayıcı panelinde
  ayrı hatırlanır.

**Düzeltmeler**
- Dosya gezgininde çift tık Windows Gezgini gibi: .txt, .md, .log, .json gibi düz metin dosyaları ve betikler (.bat, .ps1,
  .js…) not defterinde açılır; .html, .pdf, resim, Word/Excel, .csv ve diğer her şey Windows'un varsayılan programıyla
  (html varsayılan tarayıcıda) açılır. Önceden .html ve .xml de not defterine gidiyordu. Sağ tıkta ikisi de seçilebilir:
  "Not defterinde aç" ve "Varsayılan programla aç".
- Not defterinde, adres çubuğunda ve uygulamanın diğer yazı kutularında (pencerelerdeki kutular, sekme ve panel adı
  düzenleme) sağ tık menüsü yoktu; yazı sağ tıkla kopyalanıp yapıştırılamıyordu.
  Artık Kes / Kopyala / Yapıştır / Tümünü seç ve adres çubuğunda "Yapıştır ve git" var. Sayfada boş bir yere sağ tık >
  "Sayfa adresini kopyala".

## 0.3.6 · 2026-10-15

**Değişiklikler**
- YouTube panelde girişsiz kullanılır. Google hesabıyla giriş (YouTube, Gmail) Desk Helper'da desteklenmiyor: Google,
  uygulama içine gömülü tarayıcılarda girişe izin vermiyor. Gmail için Desk Helper'da ayrı bir panel yok.
- Bildirim merkezinde YouTube satırı ve sayacı kaldırıldı (girişsiz sayaç anlamsızdı); WhatsApp, Telegram, Instagram ve X
  sayaçları aynen duruyor.

**Düzeltmeler**
- Panel başlıklarında hâlâ eski emoji simgeler (▶️ gibi) görünüyordu. Artık başlıklar da sekmeler ve alt çubukla aynı
  gerçek logoları ve özel simgeleri gösteriyor; tarayıcı panelinde açık sitenin simgesi çıkıyor.
- WhatsApp ve Telegram'da (bazen Instagram, X, YouTube'da da) logo yerine eski emoji çıkıyordu: sitelerin simge dosyası
  her zaman gelmiyordu. Bu beş servisin logosu artık uygulamanın içinde; başlıkta, sekmede, kısayolda ve alt çubukta
  internetsiz de doğru logo görünür.

## 0.3.5 · 2026-10-15

**Yeni**
- Bildirim merkezi: sağ üstteki 🔔 zilde toplam okunmamış sayısı; tıklayınca WhatsApp, Telegram, Instagram, X ve YouTube
  ayrı ayrı sayılarıyla listelenir. Birine tıklayınca açık paneline geçilir, açık değilse yeni sekmede açılır. Sekme
  rozeti, panel başlığı ve zil aynı sayıları gösterir (aynı servis iki panelde açıksa iki kez sayılmaz).
- Rahatsız etme: zilin menüsünden 1 saat, bugün boyunca ya da kapatana kadar. Açıkken masaüstü bildirimleri ve
  mesajlaşma panellerinin sesi susar, sayılar saymaya devam eder.
- X (Twitter) kısayolu: Instagram'ın yanında, tek sitelik panel; e-posta ve şifreyle giriş, şifre yöneticisi bu
  panellerde de çalışır (🔑 düğmesi: "Uygulama panelleri" şifreleri).
- Simgeyi değiştir: kısayollarda, alt çubukta ve Favoriler'de sağ tık > "Simgeyi değiştir…": kendi resmin, emoji ya da
  harf + renk; "Varsayılana dön". Değiştirilmeyenler otomatik simgede kalır.
- Üst sekmelerde gerçek simgeler: açık panellerin logoları, tarayıcıda açık sitenin simgesi, özel simgeler.
- Hakkında: iletişim e-postası (kopyala), uygulamanın GitHub deposu; yeni "Yenilikler" sekmesinde sürüm notları
  (internetsiz) ve GitHub'daki sürüm notları bağlantısı.
- Tarayıcı motoru güncellendi: Chromium 130'dan 152'ye (Electron 44). Daha güvenli ve güncel; Google hesabıyla
  (YouTube, Gmail) giriş sorunu büyük olasılıkla eski motordan kaynaklanıyordu. Gerçek Google girişi bu sürümde
  kullanıcıda denenecek.

**Düzeltmeler**
- Alt çubukta uzun uygulama adları birbirine giriyordu; artık kırpılıyor, üzerine gelince tam ad görünüyor.
- Chrome uygulama kısayollarının (ör. Chrome Uzak Masaüstü) ve bazı uygulamaların simgesi boş beyaz sayfa çıkıyordu.

## 0.3.4 · 2026-10-15

**Yeni**
- Tema rengi: Ayarlar'da tek bir renk seçilir (hazır renkler ya da özel renk); çerçeveler, düğmeler, seçili sekme, menü
  işaretleri ve odak çizgileri hep bu renge döner. Açık renk seçilince düğme yazısı okunaklı kalacak şekilde koyulaşır.
- Otomatik güncelleme: açılışta yeni sürüm denetlenir; varsa sürüm notlarıyla birlikte "Şimdi güncelle / Sonra / Bu sürümü
  atla" diye sorulur. Onaylanınca indirilir, Desk Helper kapanıp aynı klasöre kurulur ve yeniden açılır (aynı kısayol, ayarlar
  ve veriler korunur). Ayarlar > Hakkında'da "Güncellemeleri denetle" düğmesi; Ayarlar'da açılışta denetlemeyi kapatma seçeneği.
- Üstteki sekmeler sürükle-bırak ile sıralanır; bırakılacak yer çizgiyle gösterilir, iki satırlı çubukta da çalışır.
- Şifre yöneticisi şifresiz hesapları da kaydeder (ör. yerel phpMyAdmin'de yalnızca kullanıcı adı); listede "(şifre yok)".

**Düzeltmeler**
- Şifre kayıtlı olduğu hâlde her girişte "kaydedilsin mi?" soruluyordu. Artık aynı site, kullanıcı adı ve şifrede sorulmuyor;
  şifre değişince "güncellensin mi?" soruluyor; kullanıcı adı boş kaydedilmiş eski kayıtlar sormadan tamamlanıyor.
- cPanel'de yalnızca şifre kaydediliyor, kullanıcı adı kaydedilmiyordu.
- cPanel "Güvenlik belirteci isteğinizde yok": oturuma özel `/cpsess…/` adresleri geri yüklenen sekmelerde ve yer imlerinde
  artık sitenin giriş sayfasından açılıyor.

## 0.3.3
- Tek menü bileşeni: bütün sağ tık ve açılır menüler aynı görünümde; web sayfalarındaki sağ tık menüsü yenilendi.
- Sade profil menüsü; adres çubuğunda 🔑 düğmesi (kayıtlı hesabı doldur, elle şifre ekle).

## 0.3.2
- Tek pencere (modal) motoru: bütün açılır pencereler aynı tasarım ve klavye davranışıyla.

## 0.3.1
- Chrome'dan bağımsız şifre yöneticisi: kaydet / güncelle sorusu, otomatik doldurma, ana parola, Chrome CSV içe aktarma.

## 0.2.9
- Açılışta boş ekran hatası düzeltildi; açılış hatasında kurtarma penceresi ve otomatik yedek.
- Site simgeleri (favicon) yükleniyor. 🍪 Açık sekmenin çerezlerini onaylı temizleme.

## 0.2.8
- WhatsApp, Telegram gibi tek sitelik paneller başka siteye gitmez; linkler tarayıcı panelinde açılır.

## 0.2.7
- Harici tarayıcılar (Chrome/Opera) kaldırıldı; bütün linkler ve site kısayolları Desk Helper tarayıcısında açılır.

## 0.2.6
- Profile bağlı yer imleri çubuğu, ☆ ile ekleme, klasörler, sürükleyerek sıralama, Chrome yer imi içe aktarma; profil silme.

## 0.2.5
- Tarayıcı panelinde sekme çakışması düzeltildi; site bildirimine tıklayınca ilgili panele geçiş.

## 0.2.4
- Kurulu Windows uygulamalarını (Microsoft Store dahil) favorilere ekleme.

## 0.2.3
- Desk Helper'ın kendi tarayıcı paneli: sekmeler ve profiller, gizli pencere.

## 0.2.2
- Kısayol ve favorilerde gerçek uygulama ve site simgeleri.

## 0.2.1
- Alt uygulama çubuğu (ana ekrana ekle mantığı), sağ tık menüleri, sürükleyerek sıralama.

## 0.2.0
- Kurulum dosyası (NSIS), rbnbilisim markası, Ayarlar, Favoriler, adlandırılabilir sekmeler.

## 0.1.1 – 0.1.9
- İlk sürümler: WhatsApp, Telegram, Instagram ve YouTube panelleri, dosya gezgini, not defteri, programları panele yerleştirme.
