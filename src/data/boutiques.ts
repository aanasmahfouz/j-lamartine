export interface BoutiqueBranch {
  id: string;
  city: { en: string; ar: string };
  name: { en: string; ar: string };
  mall: { en: string; ar: string };
  address: { en: string; ar: string };
  hours: { en: string; ar: string };
  phone: string;
  whatsappUrl: string;
  mapsUrl: string;
  image: string;
  featured?: boolean;
}

export const BRAND_SOCIALS = {
  instagram: "https://www.instagram.com/j.lamartine.eg",
  facebook: "https://www.facebook.com/jlamartine",
  tiktok: "https://www.tiktok.com/@j.lamartine.store",
  linktree: "https://linktr.ee/j.lamartine",
  logoAvatar:
    "https://ugc.production.linktr.ee/b3168cc1-c9f1-4ea0-b828-b598ae4ca7c7_305210630-470616531749178-8625115981511127400-n.png?io=true&size=avatar-v3_0",
};

export const BOUTIQUES: BoutiqueBranch[] = [
  {
    id: "nasr-city",
    city: { en: "Cairo", ar: "القاهرة" },
    name: { en: "Genena Mall — Nasr City", ar: "جنينة مول — مدينة نصر" },
    mall: { en: "Flagship Mega Store", ar: "الفرع الرئيسي — ميجا ستور" },
    address: {
      en: "9 Dr. Batrawy Street, off Abbas El Akkad St., 1st Zone, Nasr City, Cairo",
      ar: "٩ شارع الدكتور البطراوي، متفرع من شارع عباس العقاد، المنطقة الأولى، مدينة نصر، القاهرة",
    },
    hours: {
      en: "Daily 10:00 AM – 11:00 PM",
      ar: "يومياً ١٠:٠٠ صباحاً – ١١:٠٠ مساءً",
    },
    phone: "+20 12 1210 2802",
    whatsappUrl: "https://wa.me/201212102802",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Genena%20Mall%2C%209%20Street%2C%20Dr.%20Batrawy%2C%20Abbas%20El%20Akkad%2C%20St%2C%20Nasr%20City%2C%20Cairo%2C%20Egypt",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=85",
    featured: true,
  },
  {
    id: "sharm-el-sheikh",
    city: { en: "South Sinai", ar: "جنوب سيناء" },
    name: { en: "Genena City — Sharm El-Sheikh", ar: "جنينة سيتي — شرم الشيخ" },
    mall: { en: "Resort Flagship Boutique", ar: "بوتيك شرم الشيخ الرئيسي" },
    address: {
      en: "38 Haloumy Street, Ground Floor, Naama Bay, Genena City, Sharm El-Sheikh",
      ar: "٣٨ شارع هالومي، الدور الأرضي، خليج نعمة، جنينة سيتي مول، شرم الشيخ",
    },
    hours: {
      en: "Daily 11:00 AM – 12:00 AM",
      ar: "يومياً ١١:٠٠ صباحاً – ١٢:٠٠ منتصف الليل",
    },
    phone: "+20 12 1210 3663",
    whatsappUrl: "https://wa.me/201212103663",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Genena+City+Naama+Bay+Sharm+El+Sheikh",
    image:
      "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1600&q=85",
    featured: true,
  },
  {
    id: "6th-of-october",
    city: { en: "Giza", ar: "الجيزة" },
    name: { en: "6th of October City", ar: "فرع ٦ أكتوبر" },
    mall: { en: "West Cairo Mega Store", ar: "ميجا ستور غرب القاهرة" },
    address: {
      en: "Central Axis Commercial Promenade, 6th of October City, Giza",
      ar: "المحور المركزي التجاري، مدينة السادس من أكتوبر، الجيزة",
    },
    hours: {
      en: "Daily 10:00 AM – 11:00 PM",
      ar: "يومياً ١٠:٠٠ صباحاً – ١١:٠٠ مساءً",
    },
    phone: "+20 12 1210 2802",
    whatsappUrl: "https://wa.me/201212102802",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=J.Lamartine+6th+of+October+Giza+Egypt",
    image:
      "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: "mariouteya",
    city: { en: "Giza", ar: "الجيزة" },
    name: { en: "Mariouteya", ar: "فرع المريوطية" },
    mall: { en: "Giza Fashion Gallery", ar: "جاليري المريوطية للأزياء" },
    address: {
      en: "Mariouteya Main Boulevard, Pyramids District, Giza",
      ar: "طريق المريوطية الرئيسي، منطقة الهرم، الجيزة",
    },
    hours: {
      en: "Daily 10:00 AM – 11:00 PM",
      ar: "يومياً ١٠:٠٠ صباحاً – ١١:٠٠ مساءً",
    },
    phone: "+20 12 1210 2802",
    whatsappUrl: "https://wa.me/201212102802",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=J.Lamartine+Mariouteya+Giza+Egypt",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=85",
  },
];
