# BSM447 Mobil Uygulama Geliştirme — Dönem Ödevi

- **Öğrenci No:** `G231210032`
- **Konu ve Varyant:** `K02 · Menü Planlayıcı — b · Öğle yemekleri`
- **API Adresi:** `https://dummyjson.com/recipes/meal-type/Lunch`
- **Ek Kural:** `4 · Silerken onay` (Kaydedilenlerden çıkarırken *"Emin misiniz?"* sorulur; *"Vazgeç"* seçilirse kayıt kalır)
- **Kalıcı Veri Yöntemi:** `AsyncStorage` (`@react-native-async-storage/async-storage`)

## Uygulama Özeti

**Öğle Menüm**, DummyJSON Recipes API üzerinden öğle yemeklerini (`meal-type/Lunch`) uygulama çalışırken canlı olarak çeken, büyük/küçük harfe duyarsız arama sunan, seçilen tarifin ayrıntılarını (`route.params` ile) gösteren ve tarifleri haftanın günlerine (`Pzt`–`Paz`) atayarak kalıcı olarak kaydeden React Native + Expo uygulamasıdır.

- **Navigasyon:** `Bottom Tab Navigator` (`Tarifler` ve `Haftalık Menü`) + `Stack Navigator` (`Tarif Detayı`).
- **Konuya Özel Beklentiler (K02):** Listede toplam süre (`"⏱ 35 dk"` biçiminde), kaydederken haftanın gününe (`Pzt`–`Paz`) atama, Kaydedilenler ekranında güne göre gruplanmış görünüm (`SectionList`).
- **Ek Kural (#4):** Kaydedilenlerden çıkarırken *"Emin misiniz?"* onay penceresi; *"Vazgeç"* seçilirse kayıt kalır.

## Ekran Görüntüleri

| Liste (Öğle Yemekleri) | Detay (Tarif Detayı) | Kaydedilenler (Haftalık Menü) |
|---|---|---|
| ![Liste](docs/screenshots/liste.jpg) | ![Detay](docs/screenshots/detay.jpg) | ![Kaydedilenler](docs/screenshots/kaydedilenler.jpg) |

## APK ve Ekran Kaydı Bağlantıları

- **EAS Preview APK Bağlantısı:** [EAS Build — Android Preview APK](https://expo.dev/accounts/ahmtgrkem/projects/bsm447-odev-g231210032/builds/bab300cc-a0aa-4d66-b05b-8c5e02f4636b)
- **Ekran Kaydı (≤ 1 dakika, 3 ekran):** [Ekran Kaydını İzle / İndir (MP4)](https://github.com/ahmtgrkem/bsm447-odev-g231210032/releases/download/v1.0.0/demo-g231210032.mp4)

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```

Kontrol öncesi uyumluluk doğrulaması:

```bash
npx expo-doctor
```
