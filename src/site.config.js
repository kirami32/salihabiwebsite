/**
 * İşletme bilgileri tek yerden yönetilir.
 * Telefon / e-posta değiştiğinde SADECE bu dosyayı güncellemeniz yeterli;
 * site genelindeki tüm bağlantılar otomatik güncellenir.
 */
export const SITE = {
  name: 'ST Yapı Malzemeleri',

  // Görünen telefon numarası
  phone: '+90 344 000 00 00',
  // Aynı numaranın sadece rakam hali (tel: bağlantısı için)
  phoneRaw: '903440000000',

  // WhatsApp hattı
  whatsapp: '+90 500 000 00 00',
  whatsappRaw: '905000000000',

  email: 'info@styapimalzemeleri.com',

  address: 'Menderes Mahallesi, Laleli İş Merkezi B Blok Kat 3 No: 12, Kahramanmaraş',

  // WhatsApp'a tıklandığında hazır gelen mesaj
  waMessage:
    'Merhaba, ST Yapı Malzemeleri web sitesi üzerinden yazıyorum. Fiyat teklifi almak istiyorum.',
};

export const waUrl = (text = SITE.waMessage) =>
  `https://wa.me/${SITE.whatsappRaw}?text=${encodeURIComponent(text)}`;

export const mapsUrl = () =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SITE.address)}`;

// Marka şeridinde dönen etiketler
export const MARQUEE_ITEMS = [
  'Seramik & Fayans',
  'Seramik Yapıştırıcısı',
  'Hazır Beton',
  'Çimento & Kum',
  'İnşaat Demiri',
  'Yapı Kimyasalları',
  'Su Yalıtımı',
  'Zemin Kaplama',
  'Hırdavat',
  'Vitrifiye & Armatür',
];
