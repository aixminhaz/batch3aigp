export interface CategoryItem {
  id: string;
  label: string;
  englishName: string;
  description: string;
  priceRange: string;
  fabric: string;
}

export type InfoModalKey = 'about' | 'privacy' | 'terms';

export interface ImportantLinkItem {
  id: InfoModalKey;
  label: string;
}

export interface VerifiedPurchase {
  id: string;
  name: string;
  city: string;
  product: string;
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'adi-cotton',
    label: 'আদি কটন পাঞ্জাবি',
    englishName: 'Adi Cotton Panjabi',
    description:
      'আরামদায়ক ও শ্বাস-প্রশ্বাসযোগ্য খাঁটি আদি সুতি কাপড়ে তৈরি, প্রতিদিনের পরিধান ও উৎসবের জন্য উপযোগী।',
    priceRange: '৳১,২৫০ – ৳১,৬৫০',
    fabric: '১০০% পিওর আদি কটন',
  },
  {
    id: 'cumilla-khadi',
    label: 'কুমিল্লার খাদি পাঞ্জাবি',
    englishName: 'Cumilla Khadi Panjabi',
    description:
      'ঐতিহ্যবাহী কুমিল্লার হাতে বোনা খাদি ফ্যাব্রিকে তৈরি, গরমে আরাম ও শীতে স্বস্তিদায়ক।',
    priceRange: '৳১,৪৫০ – ৳১,৯৫০',
    fabric: 'হ্যান্ডলুম কুমিল্লা খাদি',
  },
  {
    id: 'ghuri-print',
    label: 'ঘুরি প্রিন্ট পাঞ্জাবি',
    englishName: 'Ghuri Print Panjabi',
    description:
      'আধুনিক ঘুরি মোটিফ প্রিন্টে সাজানো উৎসবমুখর পাঞ্জাবি, নিখুঁত ফিটিং ও টেকসই রঙের নিশ্চয়তা।',
    priceRange: '৳১,৩৯০ – ৳১,৭৯০',
    fabric: 'সফট কটন স্ক্রিন প্রিন্ট',
  },
  {
    id: 'jamdani-cotton',
    label: 'জামদানী কটন পাঞ্জাবি',
    englishName: 'Jamdani Cotton Panjabi',
    description:
      'বাংলার ঐতিহ্যবাহী জামদানী নকশায় সমৃদ্ধ প্রিমিয়াম কটন পাঞ্জাবি, ঈদ ও বিশেষ অনুষ্ঠানের জন্য অনন্য।',
    priceRange: '৳১,৮৫০ – ৳২,৪৯০',
    fabric: 'জামদানী ওভেন কটন',
  },
  {
    id: 'pan-pata-print',
    label: 'পান পাতা প্রিন্ট পাঞ্জাবি',
    englishName: 'Pan Pata Print Panjabi',
    description:
      'নান্দনিক পান পাতা মোটিফ ও সূক্ষ্ম সেলাইয়ে তৈরি হালকা ওজনের স্টাইলিশ পাঞ্জাবি।',
    priceRange: '৳১,৩৫০ – ৳১,৭৫০',
    fabric: 'প্রিমিয়াম কটন ব্লেন্ড',
  },
];

export const IMPORTANT_LINKS: ImportantLinkItem[] = [
  { id: 'about', label: 'About' },
  { id: 'privacy', label: 'Privacy Policy' },
  { id: 'terms', label: 'Terms & Conditions' },
];

export const HEAD_OFFICE = {
  heading: 'HEAD OFFICE',
  address: 'Jatrabari, Kutubkhali,',
  phone: '01845343300',
  whatsapp: '+8801867674000',
  whatsappDigits: '8801867674000',
};

export const VERIFIED_PURCHASES: VerifiedPurchase[] = [
  {
    id: 'vp-1',
    name: 'আব্দুল্লাহ মামুন',
    city: 'ঢাকা',
    product: 'জামদানী কটন পাঞ্জাবি',
  },
  {
    id: 'vp-2',
    name: 'তানভীর আহমেদ',
    city: 'চট্টগ্রাম',
    product: 'কুমিল্লার খাদি পাঞ্জাবি',
  },
  {
    id: 'vp-3',
    name: 'মাহমুদুল হাসান',
    city: 'সিলেট',
    product: 'আদি কটন পাঞ্জাবি',
  },
  {
    id: 'vp-4',
    name: 'রাশেদুল ইসলাম',
    city: 'রাজশাহী',
    product: 'পান পাতা প্রিন্ট পাঞ্জাবি',
  },
];

export const INFO_MODAL_CONTENT: Record<
  InfoModalKey,
  { title: string; subtitle: string; sections: { heading: string; body: string }[] }
> = {
  about: {
    title: 'About Panjabi Point',
    subtitle: 'Traditional Bangladeshi craftsmanship tailored for modern comfort.',
    sections: [
      {
        heading: 'Our Heritage',
        body: 'Panjabi Point curates authentic Adi Cotton, Cumilla Khadi, Jamdani Cotton, and artisan-printed Panjabis sourced directly from skilled weavers across Bangladesh.',
      },
      {
        heading: 'Head Office & Direct Support',
        body: 'Located in Jatrabari, Kutubkhali, Dhaka, our team oversees fabric inspection, sizing accuracy, and nationwide cash-on-delivery fulfillment.',
      },
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How Panjabi Point collects, protects, and uses your order information.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'We only collect details required to fulfill your order: your name, phone number, delivery address, and chosen garment size.',
      },
      {
        heading: 'Data Protection',
        body: 'Customer phone numbers and delivery records are used exclusively for order verification, courier dispatch, and customer support. We never sell or rent customer data to third parties.',
      },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Order fulfillment, delivery, and exchange terms at Panjabi Point.',
    sections: [
      {
        heading: 'Delivery & Cash on Delivery',
        body: 'Orders inside Dhaka are typically delivered within 24–48 hours and outside Dhaka within 2–4 business days. Customers may inspect the garment at delivery.',
      },
      {
        heading: 'Size Exchange Policy',
        body: 'Unused Panjabis with intact tags can be exchanged for another size within 7 days of delivery by contacting our hotline (01845343300) or WhatsApp support (+8801867674000).',
      },
    ],
  },
};

export const CHAT_QUICK_REPLIES: { question: string; answer: string }[] = [
  {
    question: 'ডেলিভারি চার্জ কত?',
    answer: 'ঢাকার ভেতরে ডেলিভারি চার্জ ৭০ টাকা এবং ঢাকার বাইরে ১৩০ টাকা। সম্পূর্ণ ক্যাশ অন ডেলিভারি সুবিধা রয়েছে।',
  },
  {
    question: 'কী কী সাইজ পাওয়া যাবে?',
    answer: 'আমাদের প্রতিটি পাঞ্জাবির ৩৮ (S), ৪০ (M), ৪২ (L), ৪৪ (XL) এবং ৪৬ (XXL) সাইজ স্টকে আছে।',
  },
  {
    question: 'অর্ডার কীভাবে করব?',
    answer: 'আপনার পছন্দের পাঞ্জাবির নাম, সাইজ, ঠিকানা ও মোবাইল নম্বর লিখে পাঠান অথবা সরাসরি ০১৮৪৫৩৪৩৩০০ নম্বরে কল করুন।',
  },
];
