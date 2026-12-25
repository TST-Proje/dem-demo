# Dem

Psikolog ve danışan için etkileşimli tasarım demosu. Backend yoktur; kişiler ve kayıtlar uydurmadır, değişiklikler yalnızca tarayıcı sekmesinde tutulur.

## Çalıştırma

Kurulum gerekmez. `index.html` dosyasını tarayıcıda açın.

Doğrudan açmak için adresin sonuna `#danisan`, `#psikolog` ya da `#yan-yana` ekleyin.

## Dosyalar

| Dosya | İçerik |
| --- | --- |
| `index.html` | Sayfa iskeleti, renkler ve stiller |
| `data.js` | Örnek veri, çalışma şablonları, bardak çizimi, ikonlar |
| `danisan.js` | Danışan ekranları ve pencereleri |
| `psikolog.js` | Psikolog ekranları ve pencereleri |
| `app.js` | İşlemler, formlar, senaryo listesi |

## Güncelleme

`main` dalına gönderilen her değişiklik GitHub Pages'te birkaç dakika içinde yayına girer. `.js` dosyaları değiştiğinde `index.html` içindeki `?v=` sayısını artırın; yoksa eski ziyaretçiler bir süre önceki sürümü görebilir.
