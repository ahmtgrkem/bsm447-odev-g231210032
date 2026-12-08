# BSM447 Mobil Uygulama Geliştirme — Dönem Ödevi

- **Öğrenci No:** `G231210032`
- **Konu ve Varyant:** `K02 · Menü Planlayıcı — b · Öğle yemekleri`
- **API Adresi:** `https://dummyjson.com/recipes/meal-type/Lunch`
- **Ek Kural:** `4 · Silerken onay` (Kaydedilenlerden çıkarırken *"Emin misiniz?"* sorulur; *"Vazgeç"* seçilirse kayıt kalır)
- **Kalıcı Veri Yöntemi:** `AsyncStorage` (`@react-native-async-storage/async-storage`)

## Uygulama Özeti

DummyJSON Recipes API üzerinden öğle yemeklerini (`meal-type/Lunch`) listeleyen, büyük/küçük harfe duyarsız arama sunan, seçilen tarifin ayrıntılarını (`route.params` ile) gösteren ve tarifleri haftanın günlerine (`Pzt`–`Paz`) atayarak kalıcı olarak kaydeden React Native + Expo uygulamasıdır.

## Ekran Görüntüleri

*(Uygulama tamamlandığında 3 ekran görüntüsü — Liste, Detay, Kaydedilenler — buraya eklenecektir.)*

| Liste | Detay | Kaydedilenler |
|---|---|---|
| *(Bekleniyor)* | *(Bekleniyor)* | *(Bekleniyor)* |

## APK ve Ekran Kaydı Bağlantıları

- **EAS APK Bağlantısı (`preview`):** *(EAS build sonrası eklenecek)*
- **Ekran Kaydı Bağlantısı (En fazla 1 dakika):** *(3 ekranı gösteren kayıt linki eklenecek)*

## Kurulum ve Çalıştırma

```bash
npm install
npx expo start
```

Kontrol öncesi uyumluluk doğrulaması için:

```bash
npx expo-doctor
```
