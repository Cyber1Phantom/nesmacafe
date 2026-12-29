// غيّر الملف ده بس لكل كافيه: الاسم والألوان والأصناف
const CAFE = {
  name: { ar: "كافيه نسمة", en: "Nesma Café" },
  tagline: { ar: "قهوة على مهلك", en: "Coffee, at your pace" },
  colors: { main: "#2b1d16", accent: "#e0b973" },
  instagram: "https://instagram.com/alaswani8080",
location: "https://maps.app.goo.gl/XXXX",
  sections: [
    { name: { ar: "قهوة", en: "Coffee" }, items: [
      { ar: "إسبريسو", en: "Espresso", price: 55 },
      { ar: "كابتشينو", en: "Cappuccino", img: "images/cappuccino.jpg", price: 85 },
      { ar: "سبانيش لاتيه", en: "Spanish latte", img: "images/spanish-latte.jpg", price: 110, dAr: "لبن مكثف وإسبريسو مزدوج", dEn: "Condensed milk, double shot" },
      { ar: "قهوة تركي", en: "Turkish coffee", price: 45 }
    ]},
    { name: { ar: "مشروبات ساقعة", en: "Cold drinks" }, items: [
      { ar: "آيس لاتيه", en: "Iced latte", img: "images/iced-latte.jpg", price: 100 ,best:true },
      { ar: "مانجو فريش", en: "Fresh mango", price: 80 },
      { ar: "ليمون بالنعناع", en: "Mint lemonade", price: 70 }
    ]},
    { name: { ar: "حلويات", en: "Desserts" }, items: [
      { ar: "تشيز كيك", en: "Cheesecake", img: "images/cheesecake.jpg", price: 130 },
      { ar: "مولتن كيك", en: "Molten cake", price: 120, dAr: "بيتقدم سخن مع آيس كريم", dEn: "Served warm with ice cream" },
      { ar: "وافل نوتيلا", en: "Nutella waffle", price: 115 }
    ]}
  ]
};
