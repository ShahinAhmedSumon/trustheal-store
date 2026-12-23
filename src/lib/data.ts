import { Order, Product, Review, StoreSettings } from "./types";

export const DEFAULT_SETTINGS: StoreSettings = {
  shopName: "TRUSTHEAL",
  tagline: "প্রতিদিনের স্টাইল ও যত্নে সেরা কালেকশন",
  hotline: "01624-644000",
  whatsapp: "8801624644000",
  email: "trusthealbd@gmail.com",
  address: "নিকুঞ্জ-২, খিলক্ষেত, ঢাকা-১২২৯",
  announcement:
    "সারা বাংলাদেশে ক্যাশ অন ডেলিভারি (COD) সুবিধা • ২৪-৪৮ ঘণ্টায় দ্রুত ডেলিভারি • ১০০% অরিজিনাল পণ্য",
  dhakaCharge: 60,
  outsideDhakaCharge: 120,
  freeDeliveryMin: 1500,
};

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "kreain-nature-soothing-gel",
    name: "ক্রিয়েন ন্যাচার সুদিং অ্যান্ড কুলিং জেল",
    category: "Health & Beauty",
    price: 599,
    regularPrice: 1450,
    discountPercent: 59,
    sku: "TH-HB-001",
    stock: 42,
    image:
      "https://trusthealbd.com/wp-content/uploads/2026/12/901114467_122112001587516822_5937447270406473797_n-300x300.jpg",
    gallery: [
      "https://trusthealbd.com/wp-content/uploads/2026/12/901114467_122112001587516822_5937447270406473797_n-300x300.jpg",
      "https://trusthealbd.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-08-at-11.02.16-PM-300x300.jpeg",
    ],
    rating: 4.9,
    reviewCount: 48,
    freeDelivery: true,
    shortDesc:
      "তাৎক্ষণিক আরাম ও শীতল অনুভূতি দিতে প্রাকৃতিক উপাদানে তৈরি প্রিমিয়াম সুদিং জেল।",
    details: [
      "১০০% অরিজিনাল ও পরীক্ষিত হার্বাল ফর্মুলা।",
      "কোনো ক্ষতিকর কেমিক্যাল বা প্যারাবেন নেই।",
      "সব ধরনের ত্বকের জন্য নিরাপদ এবং দ্রুত শোষিত হয়।",
      "নিয়মিত ব্যবহারে জ্বালাপোড়া ও অস্বস্তি দ্রুত কমে।",
    ],
    usageSteps: [
      "প্রথমে আক্রান্ত স্থান পরিষ্কার পানি দিয়ে ভালোভাবে ধুয়ে শুকিয়ে নিন।",
      "পরিমাণমতো জেল নিয়ে হালকাভাবে ম্যাসাজ করুন।",
      "ভালো ফলাফলের জন্য দিনে ২ বার (সকাল ও রাতে) ব্যবহার করুন।",
    ],
    combos: [
      { id: "c1", label: "১ পিস", qty: 1, price: 599 },
      { id: "c2", label: "২+১ ফ্রি কম্বো (৩ পিস)", qty: 3, price: 1050, badge: "সেরা অফার" },
    ],
    faqs: [
      {
        question: "এটি কি আসল প্রোডাক্ট?",
        answer: "জি, আমাদের প্রতিটি প্রোডাক্ট ১০০% অরিজিনাল এবং চেক করে ডেলিভারি নিতে পারবেন।",
      },
      {
        question: "ডেলিভারি পেতে কতদিন সময় লাগবে?",
        answer: "ঢাকার ভেতরে ২৪ ঘণ্টা এবং ঢাকার বাইরে ৪৮-৭২ ঘণ্টার মধ্যে ডেলিভারি পাবেন।",
      },
      {
        question: "কোনো অগ্রিম পেমেন্ট লাগবে কি?",
        answer: "না, কোনো অগ্রিম টাকা লাগবে না। পণ্য হাতে পেয়ে মূল্য পরিশোধ করবেন।",
      },
    ],
    published: true,
  },
  {
    id: "p2",
    slug: "gold-collagen-anti-wrinkle-cream",
    name: "গোল্ড অ্যান্ড কোলাজেন অ্যান্টি-রিঙ্কল ক্রিম",
    category: "Health & Beauty",
    price: 650,
    regularPrice: 1300,
    discountPercent: 50,
    sku: "TH-HB-002",
    stock: 35,
    image:
      "https://trusthealbd.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-09-at-7.10.43-AM-1-300x300.jpeg",
    gallery: [
      "https://trusthealbd.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-09-at-7.10.43-AM-1-300x300.jpeg",
    ],
    rating: 4.9,
    reviewCount: 124,
    freeDelivery: true,
    shortDesc:
      "ত্বকের বয়সের ছাপ ও ভাঁজ কমিয়ে প্রাকৃতিক উজ্জ্বলতা ফিরিয়ে আনে গোল্ড ও কোলাজেন ফর্মুলা।",
    details: [
      "২৪K গোল্ড এসেন্স ও হাইড্রোলাইজড কোলাজেন সমৃদ্ধ।",
      "ত্বক গভীর থেকে ময়েশ্চারাইজ করে এবং টানটান রাখে।",
      "মুখের কালচে দাগ ও ফাইন লাইন কমাতে সাহায্য করে।",
      "নারী ও পুরুষ উভয়ের ব্যবহারের উপযোগী।",
    ],
    usageSteps: [
      "মুখ ভালোভাবে ফেসওয়াশ দিয়ে ধুয়ে নিন।",
      "রাতে ঘুমানোর আগে সামান্য ক্রিম নিয়ে পুরো মুখে হালকাভাবে ম্যাসাজ করুন।",
      "নিয়মিত ২-৪ সপ্তাহ ব্যবহারে দৃশ্যমান পরিবর্তন লক্ষ্য করবেন।",
    ],
    combos: [
      { id: "c1", label: "১ পিস", qty: 1, price: 650 },
      { id: "c2", label: "২ পিস কম্বো", qty: 2, price: 1150, badge: "৳ ১৫০ সেভ" },
    ],
    faqs: [
      {
        question: "সেনসিটিভ ত্বকে ব্যবহার করা যাবে?",
        answer: "জি, এটি মাইল্ড ও স্কিন-ফ্রেন্ডলি ফর্মুলা হওয়ায় সব ধরনের ত্বকেই ব্যবহারযোগ্য।",
      },
      {
        question: "দিনে কয়বার ব্যবহার করবো?",
        answer: "রাতে ঘুমানোর আগে একবার ব্যবহার করলেই সেরা ফলাফল পাবেন।",
      },
    ],
    published: true,
  },
  {
    id: "p3",
    slug: "anti-crack-protective-cream",
    name: "অ্যান্টি-ক্র্যাক প্রোটেক্টিভ ক্রিম",
    category: "Health & Beauty",
    price: 550,
    regularPrice: 1100,
    discountPercent: 50,
    sku: "TH-HB-003",
    stock: 28,
    image:
      "https://trusthealbd.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-08-at-11.02.16-PM-300x300.jpeg",
    gallery: [
      "https://trusthealbd.com/wp-content/uploads/2026/12/WhatsApp-Image-2026-12-08-at-11.02.16-PM-300x300.jpeg",
    ],
    rating: 4.8,
    reviewCount: 36,
    freeDelivery: true,
    shortDesc:
      "ফাটা গোড়ালি, শুষ্ক হাত ও পায়ের ত্বককে নরম ও মসৃণ রাখতে কার্যকরী প্রোটেক্টিভ ক্রিম।",
    details: [
      "মাত্র কয়েক দিনেই গোড়ালির ফাটা দাগ কমাতে সাহায্য করে।",
      "দীর্ঘ সময় ধরে আর্দ্রতা ধরে রাখে।",
      "চটচটে ভাব নেই, সহজেই ত্বকে মিশে যায়।",
    ],
    usageSteps: [
      "হালকা গরম পানি দিয়ে পা ধুয়ে শুকিয়ে নিন।",
      "ফাটা জায়গায় ক্রিমটি লাগিয়ে মোজা পরে ঘুমালে দ্রুত ফল পাবেন।",
    ],
    combos: [
      { id: "c1", label: "১ পিস", qty: 1, price: 550 },
      { id: "c2", label: "২ পিস কম্বো", qty: 2, price: 990, badge: "ফ্রি ডেলিভারি" },
    ],
    faqs: [
      {
        question: "কত দিনে ফল পাওয়া যায়?",
        answer: "নিয়মিত ব্যবহারে ৫-৭ দিনের মধ্যেই ত্বক অনেক নরম হয়ে আসে।",
      },
    ],
    published: true,
  },
  {
    id: "p4",
    slug: "antique-metal-jhumka-earrings",
    name: "অ্যান্টিক মেটাল ঝুমকা (মেয়েদের জন্য)",
    category: "Jewelry",
    price: 310,
    regularPrice: 499,
    discountPercent: 38,
    sku: "TH-JW-001",
    stock: 60,
    image:
      "https://trusthealbd.com/wp-content/uploads/2026/11/Jewellery-4-300x200.webp",
    gallery: [
      "https://trusthealbd.com/wp-content/uploads/2026/11/Jewellery-4-300x200.webp",
    ],
    rating: 4.8,
    reviewCount: 72,
    shortDesc:
      "ঐতিহ্যবাহী নকশায় তৈরি হালকা ওজনের প্রিমিয়াম অ্যান্টিক মেটাল ঝুমকা।",
    details: [
      "প্রিমিয়াম অ্যান্টিক ফিনিশিং—যেকোনো শাড়ি বা থ্রি-পিসের সাথে দারুণ মানায়।",
      "হালকা ওজনের হওয়ায় দীর্ঘক্ষণ পরে থাকলেও কানে ব্যথা হয় না।",
      "রঙ সহজে নষ্ট হয় না।",
    ],
    usageSteps: [
      "ব্যবহারের পর শুকনো টিস্যু বা বক্সে সংরক্ষণ করুন।",
      "সরাসরি পারফিউম বা পানি লাগানো থেকে বিরত থাকুন।",
    ],
    combos: [
      { id: "c1", label: "১ জোড়া", qty: 1, price: 310 },
      { id: "c2", label: "২ জোড়া কম্বো", qty: 2, price: 560, badge: "জনপ্রিয়" },
    ],
    faqs: [
      {
        question: "রঙ কি উঠে যাবে?",
        answer: "সঠিক যত্নে রাখলে ও পানি-পারফিউম থেকে দূরে রাখলে দীর্ঘদিন নতুন থাকবে।",
      },
    ],
    published: true,
  },
  {
    id: "p5",
    slug: "five-leaf-clover-jewelry-set",
    name: "ফাইভ-লিফ ক্লোভার এমারেল্ড জুয়েলারি সেট",
    category: "Jewelry",
    price: 319,
    regularPrice: 550,
    discountPercent: 42,
    sku: "TH-JW-002",
    stock: 22,
    image:
      "https://trusthealbd.com/wp-content/uploads/2026/11/69358c2f34d07_800x800-300x300.jpg",
    gallery: [
      "https://trusthealbd.com/wp-content/uploads/2026/11/69358c2f34d07_800x800-300x300.jpg",
    ],
    rating: 4.9,
    reviewCount: 95,
    shortDesc:
      "নেকলেস, ব্রেসলেট, রিং ও কানের দুলসহ সম্পূর্ণ লাক্সারি ক্লোভার জুয়েলারি সেট।",
    details: [
      "৪ পিসের সম্পূর্ণ সেট (নেকলেস, ব্রেসলেট, রিং ও ইয়াররিংস)।",
      "এমারেল্ড গ্রিন ও গোল্ড প্লেটেড প্রিমিয়াম লুক।",
      "গিফট দেওয়ার জন্য অসাধারণ একটি কালেকশন।",
    ],
    usageSteps: ["এয়ারটাইট বক্সে রাখুন যাতে উজ্জ্বলতা অটুট থাকে।"],
    combos: [
      { id: "c1", label: "১টি ফুল সেট", qty: 1, price: 319 },
      { id: "c2", label: "২টি ফুল সেট", qty: 2, price: 590, badge: "৳ ৫০ সেভ" },
    ],
    faqs: [
      {
        question: "এক সেটে কী কী থাকছে?",
        answer: "একটি নেকলেস, একটি ব্রেসলেট, একটি আংটি এবং এক জোড়া কানের দুল।",
      },
    ],
    published: true,
  },
  {
    id: "p6",
    slug: "t800-ultra-smartwatch-series-8",
    name: "প্রিমিয়াম T800 আল্ট্রা স্মার্টওয়াচ সিরিজ ৮",
    category: "Others",
    price: 900,
    regularPrice: 1990,
    discountPercent: 55,
    sku: "TH-OT-001",
    stock: 14,
    image:
      "https://trusthealbd.com/wp-content/uploads/2026/11/Watch-and-cover-300x224.webp",
    gallery: [
      "https://trusthealbd.com/wp-content/uploads/2026/11/Watch-and-cover-300x224.webp",
    ],
    rating: 4.7,
    reviewCount: 64,
    shortDesc:
      "ব্লুটুথ কলিং, ফিটনেস ট্র্যাকিং ও বড় ডিসপ্লেসহ আধুনিক T800 আল্ট্রা স্মার্টওয়াচ।",
    details: [
      "১.৯৯ ইঞ্চি বড় এইচডি ফুল-টাচ ডিসপ্লে।",
      "ব্লুটুথ কলিং ও নোটিফিকেশন সাপোর্ট।",
      "Android ও iPhone উভয়েই কানেক্ট করা যায়।",
    ],
    usageSteps: [
      "ব্যবহারের আগে প্রথমবার ২ ঘণ্টা চার্জ দিয়ে নিন।",
      "HiWatch Pro অ্যাপ দিয়ে ফোনের সাথে পেয়ার করুন।",
    ],
    combos: [
      { id: "c1", label: "১ পিস স্মার্টওয়াচ", qty: 1, price: 900 },
    ],
    faqs: [
      {
        question: "আইফোনে কানেক্ট হবে?",
        answer: "জি, Android এবং iPhone দুটোতেই সহজেই কানেক্ট করা যায়।",
      },
    ],
    published: true,
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "p2",
    customerName: "সুমাইয়া আক্তার",
    rating: 5,
    comment: "খুবই ভালো প্রোডাক্ট! মাত্র ১০ দিন ব্যবহার করেই ত্বকের উজ্জ্বলতা বেড়েছে। ডেলিভারিও দ্রুত পেয়েছি।",
    date: "২০২৬-১২-১৮",
    status: "Approved",
    verified: true,
  },
  {
    id: "r2",
    productId: "p2",
    customerName: "ফারজানা ইসলাম",
    rating: 5,
    comment: "প্যাকেজিং আর কোয়ালিটি দুটোই দারুণ। ক্যাশ অন ডেলিভারিতে চেক করে নিয়েছি।",
    date: "২০২৬-১২-২০",
    status: "Approved",
    verified: true,
  },
  {
    id: "r3",
    productId: "p1",
    customerName: "মাহমুদ হাসান",
    rating: 5,
    comment: "অরিজিনাল প্রোডাক্ট, ব্যবহার করে অনেক আরাম পেয়েছি। ধন্যবাদ TrustHeal।",
    date: "২০২৬-১২-২১",
    status: "Approved",
    verified: true,
  },
  {
    id: "r4",
    productId: "p4",
    customerName: "নুসরাত জাহান",
    rating: 4,
    comment: "ঝুমকাটা দেখতে একদম ছবির মতোই সুন্দর, ওজনেও অনেক হালকা।",
    date: "২০২৬-১২-২২",
    status: "Pending",
    verified: false,
  },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "TH-1042",
    customerName: "রহিম উদ্দিন",
    phone: "01712345678",
    address: "মিরপুর ১০, ঢাকা",
    zone: "Dhaka",
    deliveryCharge: 0,
    items: [{ name: "গোল্ড অ্যান্ড কোলাজেন অ্যান্টি-রিঙ্কল ক্রিম", qty: 1, price: 650 }],
    subtotal: 650,
    total: 650,
    status: "Pending",
    courier: "Steadfast",
    successRate: 92,
    createdAt: "২০২৬-১২-২৩ ১০:১৫ AM",
  },
  {
    id: "TH-1043",
    customerName: "সাদিয়া সুলতানা",
    phone: "01898765432",
    address: "আগ্রাবাদ, চট্টগ্রাম",
    zone: "Outside Dhaka",
    deliveryCharge: 120,
    items: [{ name: "ফাইভ-লিফ ক্লোভার এমারেল্ড জুয়েলারি সেট", qty: 2, price: 590 }],
    subtotal: 590,
    total: 710,
    status: "Confirmed",
    courier: "Pathao",
    successRate: 88,
    createdAt: "২০২৬-১২-২৩ ০৯:৪০ AM",
  },
  {
    id: "TH-1044",
    customerName: "অজানা অর্ডার (টেস্ট)",
    phone: "01900112233",
    address: "অস্পষ্ট ঠিকানা, সাভার",
    zone: "Dhaka",
    deliveryCharge: 60,
    items: [{ name: "প্রিমিয়াম T800 আল্ট্রা স্মার্টওয়াচ সিরিজ ৮", qty: 1, price: 900 }],
    subtotal: 900,
    total: 960,
    status: "Pending",
    courier: "Not Assigned",
    successRate: 24,
    createdAt: "২০২৬-১২-২৩ ০৮:৩০ AM",
    note: "সন্দেহজনক নম্বর — কল করে নিশ্চিত হোন",
  },
];
