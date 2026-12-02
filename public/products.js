/* =====================================================================
   products.js — كل بيانات المحل بمكان واحد (البرق للحاسبات)
   ---------------------------------------------------------------------
   - SHOP: معلومات المحل (الأرقام، العنوان، الدوام). غيّرها هنا فقط.
   - PRODUCTS: الكتالوج. 10 منتجات (طلب أحمد: 10 منتجات فقط).
       type: "pc"  → تجميعة جاهزة   |  type: "mon" → شاشة
                     (الاثنين يظهرون بنفس شبكة المنتجات، والفلتر يعتمد على type)
       chips: 3–4 مواصفات قصيرة تظهر على البطاقة
       price: بالدينار العراقي، رقم صحيح. null = "السعر بالخاص".
       img: صورة المنتج المقصوصة (img/*.webp)
       poster: صورة الإعلان الأصلية من صفحة الفيسبوك (تظهر بالتفاصيل)
       src: تاريخ المنشور اللي انأخذ منه السعر — حتى تعرف شكد عمر السعر.
   - لإضافة منتج: انسخ عنصر وغيّر id (لازم يكون فريد) والصور.
   ===================================================================== */

window.SHOP = {
  name: "البرق للحاسبات",
  nameEn: "Al-Barq Computers",
  tagline: "تجميعات، شاشات وملحقات كيمنك — نقداً أو بالأقساط",
  // رقم الواتساب (من زر الواتساب بصفحة الفيسبوك) — الطلبات تروح له
  whatsapp: "9647877733050",
  // رقم الاتصال الأساسي بالمنشورات الحديثة (2026)
  phone: "07700736629",
  phoneIntl: "+9647700736629",
  phoneShow: "0770 073 6629",
  whatsappShow: "0787 773 3050",
  address: "بغداد – المنصور – عمارة الجادرجي – تقاطع شارع الأميرات – الطابق الأرضي",
  addressShort: "المنصور، عمارة الجادرجي",
  hours: "يومياً من 10 الصبح إلى 8:30 المسا",
  facebook: "https://www.facebook.com/profile.php?id=100078281893300",
  maps: "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent("عمارة الجادرجي المنصور بغداد"),
  currency: "د.ع",
};

window.PRODUCTS = [
  /* ---------------- التجميعات الجاهزة (منشور 29 نوفمبر 2026) ---------------- */
  {
    id: "pc-1300",
    type: "pc",
    name: "تجميعة Ryzen 5 5500 + RTX 3050",
    chips: ["Ryzen 5 5500", "RTX 3050 8GB", "16GB DDR4", "SSD 512GB"], // تظهر على البطاقة
    use: "بداية قوية للعب بدقة FHD",
    price: 1300000,
    img: "img/pc-1300.webp",
    poster: "img/pc-1300-poster.webp",
    src: "2026-11-29",
    specs: {
      cpu: "AMD Ryzen 5 5500",
      gpu: "NVIDIA RTX 3050 8GB",
      mb: "MSI B450",
      ram: "16GB DDR4 3200MHz",
      ssd: "SSD 512GB",
      cooler: "ESGaming Max",
      psu: "550W",
      case: "كيس 4 مراوح",
    },
  },
  {
    id: "pc-1690",
    type: "pc",
    name: "تجميعة Core i5-14400F + RTX 5060",
    chips: ["Core i5-14400F", "RTX 5060 8GB", "16GB DDR4", "SSD 512GB"], // تظهر على البطاقة
    use: "ألعاب اليوم بدقة FHD وإعدادات عالية",
    price: 1690000,
    img: "img/pc-1690.webp",
    poster: "img/pc-1690-poster.webp",
    src: "2026-11-29",
    specs: {
      cpu: "Intel Core i5-14400F",
      gpu: "NVIDIA RTX 5060 8GB",
      mb: "ASUS H610",
      ram: "16GB DDR4 3200MHz",
      ssd: "SSD M.2 512GB",
      cooler: "ESGaming Shadow Max",
      psu: "750W Silver",
      case: "كيس 4 مراوح ARGB",
    },
  },
  {
    id: "pc-2090",
    type: "pc",
    name: "تجميعة Ryzen 5 7500F + RTX 5060",
    chips: ["Ryzen 5 7500F", "RTX 5060 8GB", "16GB DDR5", "SSD 1TB"], // تظهر على البطاقة
    use: "منصة AM5 وذاكرة DDR5 — جاهزة للترقية",
    price: 2090000,
    img: "img/pc-2090.webp",
    poster: "img/pc-2090-poster.webp",
    src: "2026-11-29",
    specs: {
      cpu: "AMD Ryzen 5 7500F",
      gpu: "NVIDIA RTX 5060 8GB",
      mb: "ASUS B650",
      ram: "16GB DDR5",
      ssd: "SSD 1TB",
      cooler: "Gamdias Boreas E2-410",
      psu: "750W Silver",
      case: "كيس 4 مراوح ARGB",
    },
  },
  {
    id: "pc-2415",
    type: "pc",
    name: "تجميعة Core i5-14400F + RTX 4070 Super",
    chips: ["Core i5-14400F", "RTX 4070 Super", "16GB DDR5", "SSD 1TB"], // تظهر على البطاقة
    use: "لعب بدقة 2K، مونتاج وتصميم",
    price: 2415000,
    img: "img/pc-2415.webp",
    poster: "img/pc-2415-poster.webp",
    src: "2026-11-29",
    specs: {
      cpu: "Intel Core i5-14400F",
      gpu: "NVIDIA RTX 4070 Super 12GB (مروحتين)",
      mb: "Gigabyte B760 DDR5",
      ram: "16GB DDR5 6000MHz",
      ssd: "SSD M.2 1TB",
      cooler: "ESGaming Shadow Max",
      psu: "SilverStone 750W Silver",
      case: "كيس FSP بـ 4 مراوح ARGB",
    },
  },
  {
    id: "pc-3000",
    type: "pc",
    name: "تجميعة Ryzen 7 7800X3D + RTX 5060 Ti",
    chips: ["Ryzen 7 7800X3D", "RTX 5060 Ti 16GB", "16GB DDR5", "SSD 1TB"], // تظهر على البطاقة
    use: "معالج X3D للألعاب التنافسية، وتبريد مائي 360",
    price: 3000000,
    img: "img/pc-3000.webp",
    poster: "img/pc-3000-poster.webp",
    src: "2026-11-29",
    specs: {
      cpu: "AMD Ryzen 7 7800X3D",
      gpu: "PNY RTX 5060 Ti 16GB",
      mb: "ASUS PRIME B850",
      ram: "16GB DDR5 6000MHz",
      ssd: "SSD M.2 1TB",
      cooler: "Thermalright Mjolnir Vision 360 (مائي)",
      psu: "750W 80+ Gold",
      case: "كيس ESGaming",
    },
  },

  /* ---------------- الشاشات ---------------- */
  {
    id: "mon-24g11ze",
    type: "mon",
    name: "AOC 24G11ZE",
    use: "سرعة للألعاب التنافسية",
    price: 225000,
    img: "img/mon-24g11ze.webp",
    poster: "img/mon-24g11ze-poster.webp",
    src: "2026-11-12",
    chips: ['24"', "FHD", "240Hz", "Fast IPS"],
    specs: { size: '24"', res: "1920×1080 FHD", hz: "240Hz", panel: "Fast IPS", resp: "0.3ms MPRT" },
  },
  {
    id: "mon-q27g40e",
    type: "mon",
    name: "AOC Q27G40E",
    use: "دقة 2K بسعر معقول",
    price: 305000,
    img: "img/mon-q27g40e.webp",
    poster: "img/mon-q27g40e-poster.webp",
    src: "2026-11-12",
    chips: ['27"', "2K", "180Hz", "Fast IPS"],
    specs: { size: '27"', res: "2560×1440 QHD", hz: "180Hz", panel: "Fast IPS", resp: "0.5ms" },
  },
  {
    id: "mon-c27g4z",
    type: "mon",
    name: "AOC C27G4Z",
    use: "منحنية و 280Hz",
    price: 315000,
    img: "img/mon-c27g4z.webp",
    poster: "img/mon-c27g4z-poster.webp",
    src: "2026-11-12",
    chips: ['27"', "منحنية", "280Hz", "Fast VA"],
    specs: { size: '27" منحنية 1500R', res: "1920×1080 FHD", hz: "280Hz", panel: "Fast VA", resp: "0.3ms MPRT" },
  },
  {
    id: "mon-g4",
    type: "mon",
    name: "Samsung Odyssey G4 (G402)",
    use: "240Hz مع HDR10 و G-SYNC",
    price: 365000,
    img: "img/mon-g4.webp",
    poster: "img/mon-g4-poster.webp",
    src: "2026-11-21",
    chips: ['27"', "FHD", "240Hz", "IPS"],
    specs: { size: '27"', res: "1920×1080 FHD", hz: "240Hz", panel: "IPS · HDR10", resp: "1ms GTG", extra: "G-SYNC Compatible · FreeSync Premium" },
  },
  {
    id: "mon-m28u",
    type: "mon",
    name: "Gigabyte M28U",
    use: "دقة 4K للكمبيوتر والبلايستيشن 5",
    price: 590000,
    img: "img/mon-m28u.webp",
    poster: "img/mon-m28u-poster.webp",
    src: "2026-11-21",
    chips: ['28"', "4K", "144Hz", "SS IPS"],
    specs: { size: '28"', res: "3840×2160 4K UHD", hz: "144Hz", panel: "SS IPS · HDR400", resp: "1ms GTG", extra: "HDMI 2.1 ×2 · USB-C · KVM · سماعات" },
  },
];

/* أسماء أسطر المواصفات (للجداول والتفاصيل) */
window.SPEC_LABELS = {
  cpu: "المعالج", gpu: "كرت الشاشة", mb: "اللوحة الأم", ram: "الرام",
  ssd: "التخزين", cooler: "التبريد", psu: "مزود الطاقة", case: "الكيس",
  size: "الحجم", res: "الدقة", hz: "معدل التحديث", panel: "نوع اللوحة",
  resp: "زمن الاستجابة", extra: "إضافات",
};
