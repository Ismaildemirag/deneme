# Teknik Mimari (Aşama 1)

## Genel şema
Telefon tarayıcısı --(HTTPS)--> GitHub Pages (statik frontend)
Telefon tarayıcısı --(WSS)----> Node.js + Colyseus sunucusu (ayrı hosting)

GitHub Pages yalnızca statik dosya sunar. Colyseus uzun süreli WebSocket bağlantısı
ve çalışan bir Node.js süreci gerektirir. Bu yüzden ikisi ayrı yayınlanır. Bu uyumludur:
sayfa https olduğu için sunucu adresi `wss://` (güvenli WebSocket) olmalıdır.
Sunucu adresi frontend'e build sırasında `VITE_SERVER_URL` ile verilir (koda gömülmez).

## Klasörler
- `frontend/`  Vite + TypeScript + Three.js (mobil arayüz, 3D, kontroller)
- `server/`    Node.js + Colyseus (oda, otorite sunucu, oyun durumu)
- `shared/`    Ortak sabitler, mesaj tipleri, mini oyun kimlikleri
- `.github/workflows/` Otomatik derleme ve yayın

## Sunucu otoritesi
İstemci sadece girdi gönderir (joystick, zıplama, aksiyon). Konum, skor, zar,
kazanan sunucuda hesaplanır ve Colyseus Schema ile herkese yayılır.
İstemci skor/sonuç gönderemez; gelen mesajlar sunucuda doğrulanır.

## Oda kodu
5 karakter, karışabilecek harfler (0/O/1/I) yok. Aşama 5'te çakışma kontrolü ve
hızlı oynama (matchmaking) eklenecek.

## Bağlantı kopması
`allowReconnection` ile 30 sn yeniden bağlanma süresi. Oda sahibi kalıcı düşerse
sıradaki bağlı oyuncu sahip olur (iskelette var, Aşama 5'te test edilecek).

## Mini oyun altyapısı planı (Aşama 6)
Sunucu: `MiniGameBase` (soyut sınıf: `onStart`, `onTick(dt)`, `onInput`, `onEnd`, `getScores`),
`MiniGameManager` (seçer/başlatır/bitirir), `MiniGameTimer`, `MiniGameScoreManager`,
`MiniGameResultManager`, `MiniGameTransitionManager`.
İstemci: her mini oyun için bir "arena görünümü" modülü; kayıt tablosu üzerinden
yüklenir (`MiniGameId -> modül`). Yeni oyun = 1 sunucu dosyası + 1 istemci dosyası
+ kayıt satırı. Oyunlar birbirini import etmez.

## Backend hosting seçenekleri (YAYIN ÖNCESİ GÜNCEL ŞARTLARI DOĞRULA)
Aşağıdakiler genel bilgidir; ücretsiz planlar sık değişir, Aşama 11'de güncel şartları
birlikte kontrol edeceğiz.
- Render (ücretsiz web servis): bir süre trafik yoksa uykuya geçer; ilk bağlantı
  yaklaşık bir dakika gecikebilir; aylık ücretsiz saat limiti vardır. Başlangıç için en kolayı.
- Koyeb / Railway / Fly.io: ücretsiz kota, deneme kredisi veya kredi kartı gerektirebilir;
  koşulları değişken.
- Oracle Cloud "Always Free" VM: uyumaz, ama kurulum zor ve hesap onayı kısıtlı olabilir.
Ortak sınırlar: uykuya geçme (oyun ortasında değil, ilk girişte gecikme), sınırlı CPU/RAM
(8 oyunculu fizik için dikkat), aylık saat/bant genişliği kotası.
Öneri: Render ile başla; 8 kişilik gerçek test sonrası gerekirse ücretli küçük plana geç.

## Bilinen riskler
- Mobil Safari ses: ilk dokunuşta AudioContext başlatılmalı (Aşama 2).
- Üç boyutlu 8 karakter + animasyon için lisanslı/özgün model üretimi büyük iş;
  ilk sürümde basit düşük poligonlu karakterler planlıyorum.
- Sunucu 8 oyuncu + fizik için 20 Hz tick ile başlayacak, gerçek ölçümle ayarlanacak.
