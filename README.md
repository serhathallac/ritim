# Ritim — MVP

Bu proje, Ritim müzik odası fikrinin tarayıcıda çalışan ilk arayüz demosudur.

## Gereksinimler
- Node.js LTS
- Bir terminal (Windows'ta PowerShell veya VS Code Terminal)

## Bilgisayarda çalıştırma
1. ZIP dosyasını çıkar.
2. Klasörü VS Code ile aç.
3. Terminal > New Terminal seç.
4. Şu komutları sırayla çalıştır:

```bash
npm install
npm run dev
```

Terminalde görünen `http://localhost:5173` adresini tarayıcıda aç.

## Vercel'e yayınlama
1. Projeyi GitHub'a yeni bir repository olarak yükle.
2. https://vercel.com/new adresini açıp GitHub ile giriş yap.
3. Bu repository'yi Import et.
4. Framework Preset: Vite (otomatik algılanır).
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Deploy'a bas.

## Önemli: Bu sürümün sınırları
Bu ilk sürüm arayüz prototipidir. Oda listesi, sohbet, oylar ve kuyruk yalnızca bu tarayıcı oturumunda örnek veriyle çalışır; farklı kullanıcıların cihazları arasında paylaşılmaz. Gerçek ortak odalar, sunucu saatine bağlı şarkı geçişi, oda boşalınca duraklama ve karşılıklı beğeniyle özel sohbet için Supabase (veritabanı + Realtime) entegrasyonu gerekir.

Spotify bağlantısı mevcut şarkıyı Spotify'da açar. Uygulama Spotify sesini yayınlamaz ve Spotify oynatımını uzaktan kontrol etmez.
