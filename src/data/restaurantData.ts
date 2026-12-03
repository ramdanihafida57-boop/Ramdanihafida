export type MenuCategoryId =
  | 'all'
  | 'featured'
  | 'breakfast'
  | 'soups_salads'
  | 'tagines'
  | 'grills'
  | 'traditional'
  | 'drinks_sweets';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all' | 'featured'>;
  categoryLabel: string;
  servingNote: string;
  description: string;
  price: number;
  featured?: boolean;
}

export interface SpecialtyPillar {
  id: string;
  categoryId: Exclude<MenuCategoryId, 'all' | 'featured'>;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ServiceOffering {
  number: string;
  title: string;
  description: string;
}

export const RESTAURANT_INFO = {
  name: 'مطعم النعيم',
  city: 'بني درار',
  region: 'الجهة الشرقية · عمالة وجدة أنجاد',
  address: 'شارع محمد الخامس، قرب ساحة بني درار، عمالة وجدة أنجاد',
  hours: 'مفتوح يومياً من 08:00 صباحاً حتى منتصف الليل (00:00)',
  phone: '+212 536 00 42 18',
  capacity: '120 مقعداً (صالة عائلية وفضاء مفتوح)',
  serviceModes: 'حجز طاولات · توصيل ببني درار · طلبات سفرية',
};

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_alnaeem_feast_1796307614665.jpg',
  alt: 'مائدة مطعم النعيم تضم الطاجين الفخاري والمشويات والسلطات المغربية والشاي بالنعناع',
};

export const SALON_IMAGE = {
  src: '/src/assets/images/interior_alnaeem_salon_1796307618128.jpg',
  alt: 'الصالة العائلية في مطعم النعيم بتفاصيل الزليج الأخضر وخشب الأرز المغربي',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'جميع الأصناف' },
  { id: 'featured', label: 'الأطباق المميزة' },
  { id: 'breakfast', label: 'الفطور والشاي' },
  { id: 'soups_salads', label: 'الشوربات والسلطات' },
  { id: 'tagines', label: 'الطواجن الفخارية' },
  { id: 'grills', label: 'مشويات الفحم' },
  { id: 'traditional', label: 'الأطباق التقليدية' },
  { id: 'drinks_sweets', label: 'المشروبات والحلويات' },
];

export const SPECIALTY_PILLARS: SpecialtyPillar[] = [
  {
    id: 'pillar-tagines',
    categoryId: 'tagines',
    kicker: '85 درهم · طهي بطيء في الفخار',
    title: 'طاجين اللحم بالبرقوق',
    description:
      'لحم غنم طري مطهو ببطء في الفخار مع البرقوق المعسل واللوز المحمص والتوابل المغربية الأصيلة.',
    image: '/src/assets/images/dish_tagine_royal_1796307615970.jpg',
    imageAlt: 'طاجين اللحم بالبرقوق واللوز والسمسم المحمص في مطعم النعيم',
  },
  {
    id: 'pillar-grills',
    categoryId: 'grills',
    kicker: '110 درهم · شواء فوري على الفحم',
    title: 'مشويات النعيم المشكلة',
    description:
      'تشكيلة من الكباب، الكفتة، وقطع اللحم المشوية على الفحم الطازج وتقدم ساخنة مع السلطات.',
    image: '/src/assets/images/dish_charcoal_grill_1796307615776.jpg',
    imageAlt: 'صحن مشويات النعيم المشكلة على الفحم مع الكفتة والقطبان والسلطات',
  },
  {
    id: 'pillar-couscous',
    categoryId: 'traditional',
    kicker: '70 درهم · أطباق العائلات والمناسبات',
    title: 'كسكس ملكي بالخضر',
    description:
      'كسكس مغربي أصيل مع سبع خضار طازجة وقطع الدجاج البلدي والمرق المتبل بالتفاية والحمص.',
    image: '/src/assets/images/dish_couscous_royal_1796307615414.jpg',
    imageAlt: 'كسكس ملكي بالخضر والدجاج البلدي والتفاية في مطعم النعيم',
  },
  {
    id: 'pillar-harira',
    categoryId: 'soups_salads',
    kicker: 'افتتاحية المائدة والفطور',
    title: 'الحريرة والبسطيلة والفطور البلدي',
    description:
      'حريرة مغربية غنية بالتمر والليمون، بسطيلة الدجاج واللوز المقرمشة، وفطور الصباح بالمسمن والملوي والعسل الحر.',
    image: '/src/assets/images/dish_harira_pastilla_1796307616199.jpg',
    imageAlt: 'بسطيلة الدجاج واللوز الذهبية بجانب زلافة الحريرة المغربية والتمر',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // الفطور والشاي
  {
    id: 'bf-1',
    name: 'فطور النعيم البلدي الكامل',
    category: 'breakfast',
    categoryLabel: 'الفطور والشاي',
    servingNote: 'يكفي لشخصين',
    description:
      'مسمن، ملوي، بغرير، زيت زيتون بكر، عسل حر، أملو، جبن بلدي، زيتون متبل، بيض بلدي وبراد أتاي بالنعناع.',
    price: 65,
    featured: true,
  },
  {
    id: 'bf-2',
    name: 'طاجين البيض بالخليع والكمون',
    category: 'breakfast',
    categoryLabel: 'الفطور والشاي',
    servingNote: 'يقدم مع خبز الدار الساخن',
    description:
      'بيض طازج مطهو في طاجين فخاري مع الخليع البلدي المقطّع ورشة كمون وزيت زيتون.',
    price: 38,
  },
  {
    id: 'bf-3',
    name: 'فطور المسمن والجبن والعسل',
    category: 'breakfast',
    categoryLabel: 'الفطور والشاي',
    servingNote: 'مع قهوة أو شاي',
    description:
      'ثلاث قطع مسمن وملوي مورّق محضّر صباحاً مع زبدة بلدية، عسل، وجبن طري.',
    price: 32,
  },

  // الشوربات والسلطات
  {
    id: 'ss-1',
    name: 'حريرة النعيم المغربية',
    category: 'soups_salads',
    categoryLabel: 'الشوربات والسلطات',
    servingNote: 'مع التمر والشباكية والليمون',
    description:
      'شوربة مغربية أصيلة بالطماطم الطازجة، الحمص، العدس، الكرفس، القزبر وقطع اللحم الطرية.',
    price: 22,
    featured: true,
  },
  {
    id: 'ss-2',
    name: 'حساء البلبولة بزيت الزيتون والزعتر',
    category: 'soups_salads',
    categoryLabel: 'الشوربات والسلطات',
    servingNote: 'دافئ وصحي',
    description:
      'حساء شعير تقليدي مطهو بالحليب أو المرق مع الزعتر البري، الكمون، وزيت الزيتون البكر.',
    price: 18,
  },
  {
    id: 'ss-3',
    name: 'تشكيلة مقبلات النعيم (زعلوك، تكتوكة، بقوليات)',
    category: 'soups_salads',
    categoryLabel: 'الشوربات والسلطات',
    servingNote: 'صحن مشاركة',
    description:
      'باذنجان مشوي متبل، تكتوكة فلفل وطماطم، جزر مشرمل، وزيتون الشرق مع خبز الفرن.',
    price: 35,
  },
  {
    id: 'ss-4',
    name: 'سلطة النعيم الملكية',
    category: 'soups_salads',
    categoryLabel: 'الشوربات والسلطات',
    servingNote: 'موسمية وطازجة',
    description:
      'خضار موسمية طازجة، أرز متبل، شمندر، ذرة، تونة، بيض مسلوق، وزيتون أسود.',
    price: 42,
  },

  // الطواجن الفخارية
  {
    id: 'tg-1',
    name: 'طاجين اللحم بالبرقوق',
    category: 'tagines',
    categoryLabel: 'الطواجن الفخارية',
    servingNote: 'يقدم مع خبز القمح الكامل',
    description:
      'لحم غنم طري مطهو ببطء مع البرقوق المعسل واللوز المحمص والسمسم في طاجين فخاري أصيل.',
    price: 85,
    featured: true,
  },
  {
    id: 'tg-2',
    name: 'طاجين الدجاج البلدي بالحامض المصير والزيتون',
    category: 'tagines',
    categoryLabel: 'الطواجن الفخارية',
    servingNote: 'مع بطاطس أو دغميرة',
    description:
      'دجاج طازج متبل بالثوم والزنجبيل والكركم مع الليمون المرقد والزيتون الأخضر الملالي.',
    price: 70,
  },
  {
    id: 'tg-3',
    name: 'طاجين كفتة الغنم بالطماطم والبيض',
    category: 'tagines',
    categoryLabel: 'الطواجن الفخارية',
    servingNote: 'مباشرة من الفرن',
    description:
      'كرات كفتة مشوية في صلصة طماطم طازجة مع البقدونس والثوم والكمون والبيض في وسط الطاجين.',
    price: 60,
  },
  {
    id: 'tg-4',
    name: 'طاجين السمك الأبيض بالخضر والشرمولة',
    category: 'tagines',
    categoryLabel: 'الطواجن الفخارية',
    servingNote: 'تحضير يومي',
    description:
      'سمك طازج متبل بالشرمولة المغربية مع الجزر والفلفل الحلو والبطاطس والليمون.',
    price: 80,
  },

  // مشويات الفحم
  {
    id: 'gr-1',
    name: 'مشويات النعيم المشكلة',
    category: 'grills',
    categoryLabel: 'مشويات الفحم',
    servingNote: 'تقدم مع السلطات والخبز الساخن',
    description:
      'تشكيلة من الكباب، الكفتة، وقطع اللحم المشوية على الفحم الطازج مع السلطات المتبلة.',
    price: 110,
    featured: true,
  },
  {
    id: 'gr-2',
    name: 'قطبان لحم الغنم على الفحم',
    category: 'grills',
    categoryLabel: 'مشويات الفحم',
    servingNote: 'تتبيلة بصل وبقدونس',
    description:
      'مكعبات لحم غنم طرية متبلة بالبصل والمعدنوس والكمون مشوية على الجمر مع البطاطس المقلية والسلطة.',
    price: 75,
  },
  {
    id: 'gr-3',
    name: 'كوطليط الخروف المتبل بالأعشاب',
    category: 'grills',
    categoryLabel: 'مشويات الفحم',
    servingNote: 'مشوي حسب الطلب',
    description:
      'أضلاع خروف طرية مشوية على الفحم الهادئ وتقدم مع الطماطم والفلفل المشوي.',
    price: 90,
  },
  {
    id: 'gr-4',
    name: 'نصف دجاجة مشوية على الطريقة الشرقية',
    category: 'grills',
    categoryLabel: 'مشويات الفحم',
    servingNote: 'مع الأرز أو البطاطس',
    description:
      'نصف دجاجة متبلة بالأعشاب والليمون والثوم ومشوية حتى تمام النضج والقرمشة.',
    price: 58,
  },

  // الأطباق التقليدية
  {
    id: 'tr-1',
    name: 'كسكس ملكي بالخضر',
    category: 'traditional',
    categoryLabel: 'الأطباق التقليدية',
    servingNote: 'متوفر يومياً وطبق مميز يوم الجمعة',
    description:
      'كسكس مغربي أصيل مع سبع خضار طازجة وقطع الدجاج البلدي والتفاية والحمص.',
    price: 70,
    featured: true,
  },
  {
    id: 'tr-2',
    name: 'بسطيلة الدجاج واللوز المقرمشة',
    category: 'traditional',
    categoryLabel: 'الأطباق التقليدية',
    servingNote: 'حجم فردي أو عائلي',
    description:
      'ورقة بسطيلة ذهبية محشوة بالدجاج المتبل بالزعفران والبصل واللوز المحمص مع لمسة القرفة وماء الزهر.',
    price: 85,
  },
  {
    id: 'tr-3',
    name: 'الرفيسة المغربية بالدجاج البلدي',
    category: 'traditional',
    categoryLabel: 'الأطباق التقليدية',
    servingNote: 'تحضر بالمساخن والعدس',
    description:
      'تريد رقيق مسقي بمرق الدجاج البلدي والعدس والحلبة والتوابل الدافئة، تقدم ساخنة في القصعة.',
    price: 80,
  },
  {
    id: 'tr-4',
    name: 'الطنجية المراكشية في الفخار',
    category: 'traditional',
    categoryLabel: 'الأطباق التقليدية',
    servingNote: 'كمية محدودة يومياً',
    description:
      'لحم مطهو ببطء مع السمن البلدي، الثوم، الزعفران الحر، والليمون المصير حتى الذوبان.',
    price: 95,
  },

  // المشروبات والحلويات
  {
    id: 'ds-1',
    name: 'صينية أتاي مغربي بالنعناع',
    category: 'drinks_sweets',
    categoryLabel: 'المشروبات والحلويات',
    servingNote: 'براد صغير أو عائلي',
    description:
      'شاي أخضر مغربي أصيل محضر بالنعناع الطازج أو الشيبة الموسمية، يقدم مع حلويات اللوز.',
    price: 20,
    featured: true,
  },
  {
    id: 'ds-2',
    name: 'عصير برتقال بركان الطازج',
    category: 'drinks_sweets',
    categoryLabel: 'المشروبات والحلويات',
    servingNote: 'معصور لحظة الطلب',
    description:
      'عصير طبيعي 100% من برتقال المنطقة الشرقية دون أي إضافات أو سكريات.',
    price: 18,
  },
  {
    id: 'ds-3',
    name: 'عصير النعيم المنعش',
    category: 'drinks_sweets',
    categoryLabel: 'المشروبات والحلويات',
    servingNote: 'كوب كبير · طازج يومياً',
    description:
      'مزيج طبيعي من الأفوكادو، اللوز، والتمر مع لمسة عسل حر.',
    price: 25,
    featured: true,
  },
  {
    id: 'ds-4',
    name: 'صحن حلويات مغربية تقليدية',
    category: 'drinks_sweets',
    categoryLabel: 'المشروبات والحلويات',
    servingNote: 'كعب الغزال، بريوات، غريبة',
    description:
      'تشكيلة يومية من حلويات اللوز المقرمشة وكعب الغزال والشباكية بالعسل.',
    price: 35,
  },
];

export const RESTAURANT_SERVICES: ServiceOffering[] = [
  {
    number: '01',
    title: 'الصالة العائلية الهادئة',
    description:
      'فضاء واسع ومكيف مصمم لاستقبال العائلات والزوار بخصوصية وراحة تامة، مع جلسات مغربية وطاولات مريحة.',
  },
  {
    number: '02',
    title: 'الطلبات السفرية والتوصيل المحلي',
    description:
      'تغليف حراري محكم يحافظ على حرارة الطواجن والمشويات للتوصيل السريع داخل بني درار أو الاستلام من المطعم.',
  },
  {
    number: '03',
    title: 'تموين الولائم والمناسبات',
    description:
      'تجهيز قصاعي الكسكس، الطواجن الجماعية، والبسطيلة، وأطباق المشوي للأفراح والاجتماعات العائلية والمهنية.',
  },
  {
    number: '04',
    title: 'مكونات طازجة من الجهة الشرقية',
    description:
      'انتقاء يومي للحوم الطرية، زيت الزيتون، الخضر الموسمية، والتوابل الطبيعية لضمان نفس النكهة الأصيلة في كل طبق.',
  },
];
