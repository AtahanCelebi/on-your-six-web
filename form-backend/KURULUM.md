# Destek formu kurulumu (Google Apps Script)

Sitedeki `/support/` formu, kendi Google hesabında çalışan küçük bir betikle e-posta gönderir.
Alıcı adres yalnızca bu betiğin ayarlarında durur. Repoda, sitede ve GitHub'da yoktur.
Bu adımları kendi Google hesabınla sen yaparsın; yaklaşık 10 dakika sürer. Hesap açmak gerekmez.

## Adımlar

1. **Proje oluştur.** Formun e-postaları göndereceği Google hesabıyla <https://script.google.com> adresini aç ve **Yeni proje** oluştur. Projeye bir ad ver, örneğin "Website support form".

2. **Kodu yapıştır.** Editördeki `Code.gs` dosyasının içeriğini sil. Yerine bu repodaki [`apps-script/Code.gs`](apps-script/Code.gs) dosyasının tamamını yapıştır ve kaydet.

3. **Manifesti yapıştır.**
   1. Sol menüden ⚙ **Proje Ayarları**'nı aç.
   2. **"appsscript.json" manifest dosyasını düzenleyicide göster** kutusunu işaretle.
   3. Editörde görünen `appsscript.json` dosyasının içeriğini [`apps-script/appsscript.json`](apps-script/appsscript.json) ile değiştir ve kaydet.

   Betiğin istediği tek izin "senin adına e-posta göndermek".

4. **Alıcıyı ayarla.**
   1. ⚙ Proje Ayarları'nda en alttaki **Komut dosyası özellikleri** (Script Properties) bölümünde **Komut dosyası özelliği ekle**'ye tıkla.
   2. `SUPPORT_TO` = talepleri alacak e-posta adresi. Zorunlu.
   3. İsteğe bağlı ayarlar:
      - `MAX_PER_HOUR`: saatte en fazla kaç e-posta gönderilsin. Varsayılan 20.
      - `SUBJECT_PREFIX`: konu satırının başı. Varsayılan `[Support]`.
      - `SENDER_NAME`: gönderen adı. Varsayılan `Website support form`.
      - `BLOCKED_WORDS`: virgülle ayrılmış kelime ya da alan adları. Bunları içeren mesaj spam sayılır ve gönderilmez.
   4. **Komut dosyası özelliklerini kaydet**'e tıkla.

5. **Web uygulaması olarak yayımla.**
   1. Sağ üstte **Dağıt → Yeni dağıtım** seç.
   2. Tür olarak ⚙ simgesinden **Web uygulaması**'nı seç.
   3. **Şu kullanıcı olarak yürüt:** Ben.
   4. **Erişimi olanlar:** Herkes.
   5. **Dağıt**'a bas ve Google'ın izin ekranında onay ver. "Google bu uygulamayı doğrulamadı" uyarısı çıkarsa **Gelişmiş → (proje adına) git**'i seç; kendi betiğin olduğu için bu beklenen bir durum.
   6. Çıkan **Web uygulaması URL'sini** kopyala. URL `/exec` ile biter.

6. **URL'yi GitHub'a ver.**
   1. GitHub deposunda **Settings → Secrets and variables → Actions → Variables** sekmesini aç.
   2. **New repository variable** oluştur: ad `SUPPORT_FORM_ENDPOINT`, değer kopyaladığın URL.

   Bu bir secret değil, çünkü URL sitenin HTML'inde zaten herkese görünür; içinde e-posta adresi yok. Bir sonraki yayında form sitede görünür.

7. **Dene.** Yayındaki `/support/` sayfasından bir deneme talebi gönder ve e-postanın `SUPPORT_TO` adresine geldiğini kontrol et. Talebi gönderen kişiye e-postadaki **Yanıtla** ile cevap verebilirsin; yanıt adresi gönderenin adresi olarak ayarlıdır.

## Bilmen gerekenler

- E-posta, betiği yayımlayan Google hesabından gider. O hesaptan cevap verirsen o hesabın adresi müşteriye görünür. Bunu istemiyorsan betiği ayrı bir destek hesabından yayımla.
- Kodu değiştirdiğinde **Dağıt → Dağıtımları yönet → Düzenle → Yeni sürüm** yolunu kullan. Böylece URL aynı kalır. "Yeni dağıtım" yeni bir URL verir; o zaman GitHub değişkenini de güncellemen gerekir.
- Google'ın günlük e-posta kotası hesaba göre değişir. Kota dolarsa form ziyaretçiye "daha sonra deneyin" der.
- Formu kapatmak için GitHub'daki `SUPPORT_FORM_ENDPOINT` değişkenini sil. Bir sonraki yayında form kalkar ve sayfada yalnızca e-posta adresi görünür.

Ayrıntılar ve teknik sözleşme için [README.md](README.md).
