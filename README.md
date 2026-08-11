# ST Yapı Malzemeleri — Kurumsal Web Sitesi

Kahramanmaraş Menderes Mahallesi'nde faaliyet gösteren **ST Yapı Malzemeleri** için hazırlanmış,
tek sayfalık (one-page) kurumsal tanıtım sitesi.

**Tema:** siyah / beyaz / turuncu · koyu arayüz · hareketli geçişler

---

## Kullanılan teknolojiler

| Paket | Ne için |
|---|---|
| [Vite](https://vite.dev) | Derleme ve geliştirme sunucusu |
| [Tailwind CSS](https://tailwindcss.com) | Arayüz stilleri, marka renk paleti |
| [Swiper](https://swiperjs.com) | Projeler ve müşteri yorumları karuselleri |
| [AOS](https://michalsnik.github.io/aos/) | Kaydırdıkça beliren animasyonlar |
| [Lucide](https://lucide.dev) | İkon seti (yalnızca kullanılan ikonlar paketlenir) |

---

## Kurulum

```bash
npm install
npm run dev      # http://localhost:5173
```

Derleme ve önizleme:

```bash
npm run build    # çıktı: dist/
npm run preview  # http://localhost:4173
```

---

## ⚠️ Yayına almadan önce güncellenmesi gerekenler

Telefon, WhatsApp ve e-posta bilgileri **örnek (placeholder) değerlerdir**.
Tamamı tek dosyada toplandı — sadece [`src/site.config.js`](src/site.config.js) dosyasını düzenleyin,
sitedeki bütün bağlantılar (üst bar, menü, iletişim kartları, footer, WhatsApp butonu, form) otomatik güncellenir.

```js
export const SITE = {
  phone: '+90 344 000 00 00',     // ← görünen telefon
  phoneRaw: '903440000000',       // ← tel: bağlantısı (yalnız rakam)

  whatsapp: '+90 500 000 00 00',  // ← görünen WhatsApp
  whatsappRaw: '905000000000',    // ← wa.me bağlantısı (yalnız rakam)

  email: 'info@styapimalzemeleri.com',
  // ...
};
```

Ayrıca güncellenebilecekler:

- **Sosyal medya:** `index.html` içindeki footer'da Instagram ve Facebook bağlantıları `href="#"` durumunda.
- **İstatistikler:** Hero bölümündeki `data-target` değerleri (17 yıl, 1200 ürün, 480 proje).
- **Referans projeler ve yorumlar:** `index.html` içindeki ilgili `swiper-slide` blokları örnek metinlerdir.
- **Çalışma saatleri:** İletişim bölümündeki tablo.

---

## İletişim formu nasıl çalışıyor?

Sitenin sunucu tarafı yoktur. Form gönderildiğinde alanlar doğrulanır ve içerik
**WhatsApp'ta hazır bir mesaj** olarak yeni sekmede açılır. Böylece hosting maliyeti
ve e-posta sunucusu kurulumu olmadan talepler doğrudan telefona düşer.

E-posta ile toplamak isterseniz `src/main.js` içindeki `initContactForm` fonksiyonunda
`window.open(waUrl(text))` satırını bir form servisi (Formspree, Web3Forms vb.) çağrısıyla
değiştirmeniz yeterli.

---

## Görseller

Tüm fotoğraflar [Unsplash](https://unsplash.com) üzerinden alınmıştır ve
[Unsplash Lisansı](https://unsplash.com/license) kapsamında ticari kullanım dahil
ücretsiz, atıf zorunluluğu olmadan kullanılabilir. Görseller Unsplash CDN'inden
`loading="lazy"` ile servis edilir; repo boyutu şişmez.

---

## Yayın

Vercel'e bağlıdır. `main` dalına yapılan her push otomatik olarak yayına alınır.

```bash
npm run build   # yerelde doğrulama
git push        # Vercel otomatik dağıtır
```
