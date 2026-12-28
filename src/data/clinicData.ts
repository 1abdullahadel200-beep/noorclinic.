export type OfferCategory = 'sessions' | 'featured' | 'two_plus_two' | 'pulses';

export interface OfferItem {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  priceNote: string;
  details: string[];
  featured?: boolean;
  category: OfferCategory;
}

export interface PriceRow {
  id: string;
  service: string;
  bonus: string;
  price: string;
}

export interface ClinicReel {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
}

export interface GalleryPoster {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export interface PhoneContact {
  id: string;
  label: string;
  display: string;
  tel: string;
  whatsapp: string;
}

export const CLINIC_INFO = {
  brandName: 'NOOR Clinic',
  brandSub: 'Laser & Skin Clinic',
  device: 'Candela GentleLase 2025',
  deviceArabic: 'جهاز كانديلا جنتيل ليز الأمريكي 2025 مزود بخاصية التبريد الكامل 2025',
  facebookUrl: 'https://www.facebook.com/Noor.clinic.eg',
  mapsUrl: 'https://maps.app.goo.gl/xP96shzZDF7D1XpR7?g_st=ac',
  mapCenter: {
    lat: 29.9914,
    lng: 31.1489,
  },
  addressShort: 'فرع الهرم: اللبيني هرم، آخر النفق، فوق عيادة داوي ومعمل بريق',
  addressFull:
    'فرع الهرم: اللبيني هرم، آخر النفق، جنب آخر العنقود، العمارة البيضة اللي تحتها ميسو، فوق عيادة داوي ومعمل بريق – الدور التاني',
  whatsappDefault: '201024280500',
  phones: [
    {
      id: 'primary',
      label: 'الرقم الأول — اتصال وواتساب',
      display: '010 2428 0500',
      tel: '01024280500',
      whatsapp: '201024280500',
    },
    {
      id: 'secondary',
      label: 'الرقم الثاني — اتصال وواتساب',
      display: '011 4960 0652',
      tel: '01149600652',
      whatsapp: '201149600652',
    },
  ] as PhoneContact[],
  logoScreenshot: '/assets/aistudio/dab1094b-2c82-4ccb-b3e5-d6443eca3efb_aeb8aaf2.jpg',
  heroPoster: '/assets/aistudio/0340e2f8-2ec3-4700-b8a7-e09745ee6d5e_3bab14d8.jpg',
  offersSheet: '/assets/aistudio/4832f89e-2b2a-48c9-91ee-d128ddfcb192_759bf3d7.jpg',
  offersCollage: '/assets/aistudio/9923b809-b8e3-4bac-b798-0a39adde9384_baa08082.jpg',
};

export const SINGLE_SESSION_OFFERS: PriceRow[] = [
  { id: 's-bku-1', service: 'بكيني وبكيني لاين وأندر آرم', bonus: 'جلسة واحدة', price: '180 ج' },
  { id: 's-bku-4', service: '4 جلسات بكيني وبكيني لاين وأندر آرم', bonus: 'باقة توفير', price: '660 ج' },
  { id: 's-bk-1', service: 'بكيني وبكيني لاين', bonus: 'جلسة واحدة', price: '120 ج' },
  { id: 's-ua-1', service: 'أندر آرم', bonus: '3 جلسات بـ 200 ج', price: '70 ج' },
  { id: 's-face', service: 'وجه كامل', bonus: 'جلسة واحدة', price: '120 ج' },
  { id: 's-face-neck', service: 'وجه ورقبة', bonus: 'جلسة واحدة', price: '150 ج' },
  { id: 's-mustache', service: 'موستاج', bonus: 'عرض لفترة محدودة', price: '30 ج' },
  { id: 's-neck-f', service: 'رقبة أمامي', bonus: 'جلسة واحدة', price: '50 ج' },
  { id: 's-neck-b', service: 'رقبة خلفي', bonus: 'جلسة واحدة', price: '50 ج' },
  { id: 's-ha-low', service: 'هاف آرم سفلي', bonus: 'جلستين بـ 400 ج', price: '250 ج' },
  { id: 's-ha-up', service: 'هاف آرم علوي', bonus: 'جلسة واحدة', price: '400 ج' },
  { id: 's-fa', service: 'فول آرم كامل', bonus: 'جلسة واحدة', price: '550 ج' },
  { id: 's-hl-low', service: 'هاف ليج سفلي', bonus: 'جلستين بـ 800 ج', price: '450 ج' },
  { id: 's-hl-up', service: 'هاف ليج علوي', bonus: 'جلستين بـ 1,000 ج', price: '550 ج' },
  { id: 's-fl', service: 'فول ليج كامل', bonus: 'جلسة واحدة', price: '800 ج' },
  { id: 's-hb', service: 'هاف بادي', bonus: 'عرض شامل', price: '750 ج' },
  { id: 's-fb-no', service: 'فول بادي بدون بطن وضهر', bonus: 'جلسة كاملة', price: '1,200 ج' },
  { id: 's-fb-all', service: 'فول بادي بالبطن والضهر', bonus: 'جلسة كاملة', price: '1,650 ج' },
];

export const FEATURED_OFFERS: OfferItem[] = [
  {
    id: 'twelve-sessions-660',
    title: 'باقة الـ 12 جلسة ليزر',
    subtitle: 'العرض الأكثر طلباً في NOOR Clinic',
    price: '660',
    priceNote: 'جنيه للباقة كاملة',
    details: [
      '4 جلسات بكيني + 4 بكيني لاين + 4 أندر آرم',
      'أو باقة 4 جلسات مدمجة للمناطق الثلاث بـ 660 ج',
      'على جهاز Candela GentleLase الأمريكي 2025',
      'خاصية التبريد الكامل 2025 لراحة الجلسة',
    ],
    featured: true,
    category: 'featured',
  },
  {
    id: 'half-body-750',
    title: 'عرض الهاف بادي',
    subtitle: 'مع 3 مناطق مجانية داخل العرض',
    price: '750',
    priceNote: 'جنيه للجلسة',
    details: [
      'هاف آرم سفلي + هاف ليج سفلي',
      'بكيني + بكيني لاين + أندر آرم هدية',
      'نظام تبريد كامل 2025 لراحة أكبر',
      'تعقيم 100% وأدوات فردية أمامكِ',
    ],
    featured: false,
    category: 'featured',
  },
  {
    id: 'full-body-1200',
    title: 'فول بادي (بدون بطن وضهر)',
    subtitle: 'نتائج سريعة وناعمة بأمان تام',
    price: '1,200',
    priceNote: 'جنيه للجلسة',
    details: [
      'تغطية كاملة للذراعين والرجلين والمناطق الأساسية',
      'تحديد نوع البشرة والشعر قبل البدء',
      'إعدادات دقيقة تناسب طبيعة بشرتكِ',
    ],
    featured: false,
    category: 'featured',
  },
  {
    id: 'full-body-1650',
    title: 'فول بادي بالبطن والضهر',
    subtitle: 'تغطية شاملة لجميع مناطق الجسم',
    price: '1,650',
    priceNote: 'جنيه للجلسة',
    details: [
      'كافة مناطق الجسم شاملة البطن والضهر',
      'جلسة مريحة بخاصية التبريد الكامل 2025',
      'إشراف وتجهيز طبي كامل داخل العيادة',
    ],
    featured: false,
    category: 'featured',
  },
];

export const TWO_PLUS_TWO_OFFERS: PriceRow[] = [
  { id: 'mustache-4', service: 'جلستين موستاج', bonus: '+ جلستين هدية', price: '100 ج' },
  { id: 'hands-4', service: 'جلستين كف الإيد', bonus: '+ جلستين هدية', price: '130 ج' },
  { id: 'underarm-4', service: 'جلستين أندر آرم', bonus: '+ جلستين هدية', price: '200 ج' },
  { id: 'face-4', service: 'جلستين وجه', bonus: '+ جلستين هدية', price: '400 ج' },
  { id: 'bikini-line-4', service: 'جلستين بكيني وبكيني لاين', bonus: '+ جلستين هدية', price: '400 ج' },
  { id: 'face-neck-4', service: 'جلستين وجه ورقبة', bonus: '+ جلستين هدية', price: '600 ج' },
  {
    id: 'bikini-underarm-4',
    service: 'جلستين بكيني وبكيني لاين وأندر آرم',
    bonus: '+ جلستين هدية',
    price: '600 ج',
  },
  { id: 'half-arms-4', service: 'جلستين نصف اليدين', bonus: '+ جلستين هدية', price: '900 ج' },
  { id: 'half-legs-4', service: 'جلستين نص الرجل', bonus: '+ جلستين هدية', price: '1,500 ج' },
  { id: 'full-body-4', service: 'جلستين فول بادي', bonus: '+ جلستين هدية', price: '3,999 ج' },
];

export const PULSE_OFFERS: PriceRow[] = [
  { id: 'p-500', service: '500 نبضة', bonus: 'سعر النبضة 50 قرش', price: '250 ج' },
  { id: 'p-1000', service: '1,000 نبضة', bonus: '+ 200 نبضة هدية', price: '500 ج' },
  { id: 'p-2000', service: '2,000 نبضة', bonus: '+ 300 نبضة هدية', price: '1,000 ج' },
  { id: 'p-3000', service: '3,000 نبضة', bonus: '+ 400 نبضة هدية', price: '1,500 ج' },
  { id: 'p-4000', service: '4,000 نبضة', bonus: '+ 500 نبضة هدية', price: '2,000 ج' },
  { id: 'p-5000', service: '5,000 نبضة', bonus: '+ 750 نبضة هدية', price: '2,500 ج' },
  { id: 'p-6000', service: '6,000 نبضة', bonus: '+ 1,000 نبضة هدية', price: '3,000 ج' },
];

export const CLINIC_REELS: ClinicReel[] = [
  {
    id: 'reel-tour',
    title: 'تجربة حقيقية داخل NOOR Clinic',
    subtitle: 'جولة في الغرف، التجهيز والتعقيم، وجلسة مباشرة بجهاز كانديلا جنتل ليز 2025.',
    duration: '0:47',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-28_at_9.51.25_AM__2__a91509da.mp4',
  },
  {
    id: 'reel-hygiene',
    title: 'التعقيم وعروض النبضات والموستاج',
    subtitle: 'أدوات فردية بتتفتح قدامك، موستاج بـ 30 ج، وعرض الـ 1000 نبضة + 200 هدية.',
    duration: '0:42',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-28_at_9.52.18_AM__2__f586882d.mp4',
  },
  {
    id: 'reel-fullbody',
    title: 'عروض الفول بادي مع التبريد الكامل',
    subtitle: '1200 ج بدون بطن وضهر و1650 ج كامل بجهاز Candela GentleLase 2025.',
    duration: '0:27',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-28_at_9.51.25_AM_d780e892.mp4',
  },
];

export const CLINIC_GALLERY: GalleryPoster[] = [
  {
    id: 'poster-12',
    title: 'عرض الـ 12 جلسة بـ 660 جنيه',
    caption: '4 بكيني + 4 بكيني لاين + 4 أندر آرم',
    src: CLINIC_INFO.heroPoster,
    alt: 'بوستر عرض 12 جلسة ليزر بـ 660 جنيه في NOOR Clinic',
  },
  {
    id: 'poster-2plus2',
    title: 'قائمة باقات الجلسات المضاعفة',
    caption: 'جلستين وعليهم جلستين هدية لكل مناطق الجسم',
    src: CLINIC_INFO.offersSheet,
    alt: 'قائمة أسعار جلستين وعليهم جلستين هدية في NOOR Clinic',
  },
  {
    id: 'poster-all',
    title: 'تشكيلة عروض NOOR Clinic',
    caption: 'الهاف بادي والنبضات وباقات الـ 12 جلسة',
    src: CLINIC_INFO.offersCollage,
    alt: 'مجموعة بوسترات عروض NOOR Clinic لليزر',
  },
];

export const TECHNOLOGY_POINTS = [
  {
    index: '01.',
    title: 'جهاز Candela GentleLase الأمريكي 2025',
    description:
      'أحدث إصدار أمريكي 2025 لإزالة الشعر بالليزر بدقة عالية وفعالية ملحوظة من أولى الجلسات لجميع أنواع البشرة.',
  },
  {
    index: '02.',
    title: 'خاصية التبريد الكامل 2025',
    description:
      'تبريد متواصل ولطيف مع كل نبضة يقلل الإحساس بالحرارة ويجعل الجلسة سريعة ومريحة خاصة للمناطق الحساسة.',
  },
  {
    index: '03.',
    title: 'تعقيم 100% وأدوات استخدام مرة واحدة',
    description:
      'كل الأدوات والملحقات المعقّمة تُفتح أمامكِ داخل الغرفة قبل بدء الجلسة، مع التزام كامل بالنظافة والخصوصية.',
  },
  {
    index: '04.',
    title: 'إعدادات مخصصة لكل بشرة وشعر',
    description:
      'تحديد دقيق لنوع البشرة وكثافة الشعر قبل الجلسة لاختيار الدرجة المناسبة لكِ بأعلى أمان ونتيجة.',
  },
];

export const VISIT_STEPS = [
  {
    step: '01.',
    title: 'اختاري العرض واحجزي في دقيقة',
    description: 'حدّدي الباقة المناسبة لكِ وتواصلي معنا مباشرة عبر أي من رقمي الواتساب لتأكيد موعدكِ.',
  },
  {
    step: '02.',
    title: 'تحديد الإعدادات والتجهيز الطبي',
    description: 'داخل العيادة نراجع نوع البشرة والشعر ونجهّز الأدوات الفردية المعقّمة أمامكِ.',
  },
  {
    step: '03.',
    title: 'جلسة سريعة بالتبريد الكامل 2025',
    description: 'تجربة لطيفة بجهاز Candela GentleLase 2025 لنعومة تدوم وإطلالة واثقة مع بداية 2027.',
  },
];
