const FEATURE_GROUPS = [
  { id: "look", ar: "المظهر العام", en: "General look" },
  { id: "header", ar: "الهيدر والقوائم", en: "Header and menus" },
  { id: "footer", ar: "الفوتر", en: "Footer" },
  { id: "product", ar: "المنتج والبطاقة", en: "Product and card" },
  { id: "pages", ar: "التصنيف والسلة", en: "Category and cart" },
  { id: "popups", ar: "النوافذ والإشعارات", en: "Popups and notices" },
  { id: "extras", ar: "مزايا إضافية", en: "Extra features" }
];

const FEATURES = [
  {
    id: "colors", group: "look",
    ar: "الالوان", en: "Colors",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← الالوان", en: "Customize theme ← Theme Settings ← Colors" },
    desc: {
      ar: "ألوان وخلفية المتجر، والهيدر، والقائمة الجانبية، والفوتر، والقائمة السفلية للجوال.",
      en: "Colors and backgrounds for the store, header, side menu, footer, and mobile bottom menu."
    }
  },
  {
    id: "fonts", group: "look",
    ar: "الخطوط", en: "Fonts",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← الخطوط", en: "Customize theme ← Theme Settings ← Fonts" },
    desc: {
      ar: "اختيار خط المتجر من القائمة، أو رفع خط خاص عبر رابط ملف woff2.",
      en: "Choose the store font from the list, or upload a custom font with a woff2 file link."
    }
  },
  {
    id: "general", group: "look",
    ar: "اعدادت عامة للمتجر", en: "General store settings",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← اعدادت عامة للمتجر", en: "Customize theme ← Theme Settings ← General store settings" },
    desc: {
      ar: "حماية المحتوى، وإخفاء المنتجات غير المتوفرة، والمسافة بين الأقسام، وحجم الخط، وزر عرض الكل.",
      en: "Content protection, hiding out-of-stock products, spacing between sections, font size, and the view-all button."
    }
  },
  {
    id: "section-reveal", group: "look",
    ar: "أنيميشن ظهور الأقسام عند النزول", en: "Section reveal animation on scroll",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← اعدادت عامة للمتجر ← أنيميشن ظهور الأقسام عند النزول", en: "Customize theme ← Theme Settings ← General store settings ← Section reveal animation on scroll" },
    desc: {
      ar: "حركة ظهور أقسام الرئيسية أثناء النزول في الصفحة.",
      en: "The reveal motion of homepage sections while scrolling."
    }
  },
  {
    id: "title-border", group: "look",
    ar: "خط زخرفة عناوين الأقسام", en: "Section title decorative border",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← اعدادت عامة للمتجر ← خط زخرفة عناوين الأقسام", en: "Customize theme ← Theme Settings ← General store settings ← Section title decorative border" },
    desc: {
      ar: "الخط أو الصورة التي تظهر تحت عناوين الأقسام في الرئيسية.",
      en: "The line or image shown under section titles on the homepage."
    },
    media: [
      { ar: "صورة خط الزخرفة", en: "Decorative border image", size: { ar: "صورة أفقية بخلفية شفافة", en: "Horizontal image with a transparent background" } }
    ]
  },
  {
    id: "scripts", group: "look",
    ar: "سكربتات وتنسيقات", en: "Scripts and styles",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← اعدادت عامة للمتجر", en: "Customize theme ← Theme Settings ← General store settings" },
    desc: {
      ar: "ثلاث خانات للصق أكواد التتبع أو التنسيقات: داخل head، وأعلى body، وأسفل body.",
      en: "Three fields for tracking codes or styles: inside head, at the top of body, and at the bottom of body."
    }
  },
  {
    id: "loading-page", group: "look",
    ar: "صفحة التحميل", en: "loading page",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة التحميل", en: "Customize theme ← Theme Settings ← loading page" },
    desc: {
      ar: "شاشة تظهر قبل اكتمال تحميل المتجر. يمكن إخفاؤها، أو قصرها على الرئيسية، مع شعار ولون خلفية.",
      en: "A screen shown before the store finishes loading. It can be hidden, limited to the homepage, and given a logo and background color."
    },
    media: [
      { ar: "شعار صفحة التحميل", en: "Loading page logo", size: { ar: "اختياري، وإلا يُستخدم شعار المتجر", en: "Optional; otherwise the store logo is used" } }
    ]
  },

  {
    id: "announcement-bar", group: "header", image: "announcement-bar",
    ar: "شريط علوي", en: "Top bar",
    path: { ar: "تخصيص الثيم ← اعلى الصفحة ← شريط علوي", en: "Customize theme ← Header ← Top bar" },
    desc: {
      ar: "شريط أعلى المتجر: شريط متحرك، أو سلايدر، أو نص ثابت، أو نسخ كود خصم، أو عداد خصم.",
      en: "The bar above the store: moving marquee, slider, static text, copy coupon code, or discount countdown."
    }
  },
  {
    id: "header-style", group: "header", image: "header-style",
    ar: "رأس الصفحة", en: "header settings",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← رأس الصفحة", en: "Customize theme ← Theme Settings ← header settings" },
    desc: {
      ar: "شكل الهيدر، والقائمة الشفافة، والهيدر الزجاجي عند التمرير، وشريط التصنيفات، وإخفاء البحث أو المفضلة أو اللغة.",
      en: "Header layout, transparent header, glass header on scroll, category bar, and hiding search, wishlist, or language."
    }
  },
  {
    id: "header-logos", group: "header", image: "header-style",
    ar: "شعار الهيدر", en: "Header logo",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← رأس الصفحة", en: "Customize theme ← Theme Settings ← header settings" },
    desc: {
      ar: "شعار الهيدر، وشعار يظهر عند التمرير، وشعار للقائمة الشفافة، مع التحكم في حجم الشعار.",
      en: "The header logo, a logo shown on scroll, a logo for the transparent header, and logo size."
    }
  },
  {
    id: "mega-menu", group: "header", image: "mega-menu",
    ar: "القائمة المنسدلة", en: "Dropdown menu",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← رأس الصفحة ← القائمة المنسدلة", en: "Customize theme ← Theme Settings ← header settings ← Dropdown menu" },
    desc: {
      ar: "قائمة التصنيفات المنسدلة، مع إمكانية إضافة صف لكل تصنيف رئيسي وحتى بانرين له.",
      en: "The dropdown category menu. Add one row per main category and up to two banners for it."
    },
    media: [
      { ar: "صورة البانر", en: "Banner image", size: "440 × 560" }
    ]
  },
  {
    id: "search-menu", group: "header", image: "search-menu",
    ar: "عناصر تظهر ف قائمة البحث", en: "Items appear in search menu",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← رأس الصفحة ← عناصر تظهر ف قائمة البحث", en: "Customize theme ← Theme Settings ← header settings ← Items appear in search menu" },
    desc: {
      ar: "محتوى يظهر عند فتح البحث: الأكثر بحثاً، وصور إضافية، ومنتجات مختارة.",
      en: "Content shown when search opens: most searched items, extra images, and selected products."
    },
    media: [
      { ar: "الصورة", en: "Image", size: "195 × 195" }
    ]
  },
  {
    id: "header-cta", group: "header", image: "header-style",
    ar: "زر مخصص في الهيدر", en: "Custom header button",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← رأس الصفحة ← زر مخصص في الهيدر", en: "Customize theme ← Theme Settings ← header settings ← Custom header button" },
    desc: {
      ar: "زر إضافي في الهيدر بنص ورابط، ويمكن إضافة أيقونة أو صورة.",
      en: "An extra header button with text and a link, plus an optional icon or image."
    }
  },
  {
    id: "header-promo", group: "header", image: "header-style",
    ar: "جملة ترويجية للمتجر", en: "Promotional Sentence for Store",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← رأس الصفحة ← جملة ترويجية للمتجر", en: "Customize theme ← Theme Settings ← header settings ← Promotional Sentence for Store" },
    desc: {
      ar: "جملة قصيرة مع صورة اختيارية تظهر في الهيدر.",
      en: "A short sentence with an optional image, shown in the header."
    }
  },
  {
    id: "side-menu", group: "header", image: "side-menu",
    ar: "اعدادات القائمة الجانبية", en: "Side menu settings",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← اعدادات القائمة الجانبية", en: "Customize theme ← Theme Settings ← Side menu settings" },
    desc: {
      ar: "عرض القائمة، وصور التصنيفات، وسلايدر الصور، وبانرات القائمة الجانبية.",
      en: "Menu width, category images, the image slider, and side-menu banners."
    },
    media: [
      { ar: "صورة السلايدر أو البانر", en: "Slider or banner image", size: "600 × 180" }
    ]
  },

  {
    id: "footer-look", group: "footer", image: "footer-look",
    ar: "اسفل الصفحة", en: "footer settings",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← اسفل الصفحة", en: "Customize theme ← Theme Settings ← footer settings" },
    desc: {
      ar: "شعار الفوتر، وتوسيط المحتوى، وشكل معلومات التواصل، والشهادة الضريبية والسجل التجاري والشهادات الأخرى.",
      en: "Footer logo, content alignment, contact info style, VAT certificate, commercial registration, and other certificates."
    }
  },
  {
    id: "footer-about", group: "footer", image: "footer-look",
    ar: "عن المتجر", en: "About us",
    path: { ar: "تخصيص الثيم ← اسفل الصفحة ← عن المتجر", en: "Customize theme ← footer ← About us" },
    desc: {
      ar: "نص تعريفي يظهر في أسفل المتجر.",
      en: "Introductory text shown in the store footer."
    }
  },
  {
    id: "footer-links", group: "footer", image: "footer-look",
    ar: "روابط مهمة", en: "Important links",
    path: { ar: "تخصيص الثيم ← اسفل الصفحة ← روابط مهمة", en: "Customize theme ← footer ← Important links" },
    desc: {
      ar: "عمود روابط في الفوتر، ويمكن إخفاؤه وتغيير عنوانه وإضافة الروابط.",
      en: "A footer link column. It can be hidden, renamed, and filled with links."
    }
  },
  {
    id: "footer-help", group: "footer", image: "footer-look",
    ar: "روابط مساعدة", en: "Help links",
    path: { ar: "تخصيص الثيم ← اسفل الصفحة ← روابط مساعدة", en: "Customize theme ← footer ← Help links" },
    desc: {
      ar: "عمود روابط المساعدة في الفوتر، ويمكن إخفاؤه وتغيير عنوانه.",
      en: "The help-links column in the footer. It can be hidden and renamed."
    }
  },
  {
    id: "footer-contact", group: "footer", image: "footer-look",
    ar: "تواصل معنا", en: "Contact us",
    path: { ar: "تخصيص الثيم ← اسفل الصفحة ← تواصل معنا", en: "Customize theme ← footer ← Contact us" },
    desc: {
      ar: "الجوال، والبريد، والموقع، وأيقونات التواصل في الفوتر، مع إمكانية إخفاء القسم.",
      en: "Phone, email, location, and social icons in the footer. The section can be hidden."
    }
  },

  {
    id: "product-card", group: "product", image: "product-card",
    ar: "بطاقة المنتج", en: "product card",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← بطاقة المنتج", en: "Customize theme ← Theme Settings ← product card" },
    desc: {
      ar: "شكل بطاقة المنتج: الصورة، والحواف، وزر الإضافة للسلة، والتقييم، ونسبة الخصم، والنظرة السريعة.",
      en: "Product card look: image, edges, add-to-cart button, rating, discount badge, and quick view."
    }
  },
  {
    id: "product-options", group: "product", image: "product-card",
    ar: "تخصيص طريقة عرض كل خيار على حدة", en: "Customize display per product option",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← بطاقة المنتج ← تخصيص طريقة عرض كل خيار على حدة", en: "Customize theme ← Theme Settings ← product card ← Customize display per product option" },
    desc: {
      ar: "عرض خيارات المنتج داخل البطاقة، ودوائر الألوان، وألوان المربعات النصية.",
      en: "Show product options on the card, including color circles and text-option box colors."
    }
  },
  {
    id: "product-ticker", group: "product", image: "product-card",
    ar: "شريط نصوص متحرك على البطاقة", en: "Product card ticker bar",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← بطاقة المنتج ← شريط نصوص متحرك على البطاقة", en: "Customize theme ← Theme Settings ← product card ← Product card ticker bar" },
    desc: {
      ar: "شريط متحرك على بطاقة المنتج، بمحتوى عام أو محتوى خاص بمنتجات محددة.",
      en: "A moving strip on the product card, with general text or text for selected products."
    }
  },
  {
    id: "product-countdown", group: "product", image: "product-card",
    ar: "عداد المنتجات", en: "Product countdown",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← عداد المنتجات", en: "Customize theme ← Theme Settings ← Product countdown" },
    desc: {
      ar: "يظهر على بطاقة المنتج وصفحة المنتج. عند تفعيله تكون له الأولوية على عداد الخصم في النظام.",
      en: "Shows on the product card and product page. When enabled, it takes priority over the system sale countdown."
    }
  },
  {
    id: "product-page", group: "product", image: "product-page",
    ar: "صفحة المنتج", en: "product page",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج", en: "Customize theme ← Theme Settings ← product page" },
    desc: {
      ar: "توزيع صفحة المنتج، ومعرض الصور، وإخفاء عناصر مثل الكمية أو زر الشراء.",
      en: "Product page layout, image gallery, and hiding items such as quantity or the buy button."
    }
  },
  {
    id: "cashback", group: "product", image: "product-page",
    ar: "كاش باك", en: "Cashback",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← كاش باك", en: "Customize theme ← Theme Settings ← product page ← Cashback" },
    desc: {
      ar: "عرض الكاش باك في صفحة المنتج. اكتب نفس قيمة الكاش باك في لوحة زد، واترك القيمة 0 للإيقاف.",
      en: "Shows cashback on the product page. Enter the same value as the Zid cashback rule, and leave 0 to turn it off."
    }
  },
  {
    id: "product-tabs", group: "product", image: "product-tabs",
    ar: "تبويبات صفحة المنتج", en: "Product page tabs",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← تبويبات صفحة المنتج", en: "Customize theme ← Theme Settings ← product page ← Product page tabs" },
    desc: {
      ar: "تبويبات إضافية في صفحة المنتج بجانب الوصف والتقييمات.",
      en: "Extra tabs on the product page next to the description and reviews."
    }
  },
  {
    id: "detail-sections", group: "product", image: "detail-sections",
    ar: "أقسام من الحقول المخصصة", en: "Sections from custom fields",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← أقسام من الحقول المخصصة", en: "Customize theme ← Theme Settings ← product page ← Sections from custom fields" },
    desc: {
      ar: "عرض حقول المنتج المخصصة كأقسام داخل صفحة المنتج.",
      en: "Shows product custom fields as sections on the product page."
    }
  },
  {
    id: "promo-badge", group: "product", image: "promo-badge",
    ar: "الشريط الترويجي فوق اسم المنتج", en: "Promotional badge above product title",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← الشريط الترويجي فوق اسم المنتج", en: "Customize theme ← Theme Settings ← product page ← Promotional badge above product title" },
    desc: {
      ar: "شارة ونص ترويجي فوق اسم المنتج، لكل المنتجات أو لمنتجات وتصنيفات محددة.",
      en: "A badge and promotional text above the product name, for all products or selected products and categories."
    }
  },
  {
    id: "urgency", group: "product", image: "product-page",
    ar: "رسائل تنبيه تحت معلومات المنتج", en: "Urgency messages below product info",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← رسائل تنبيه تحت معلومات المنتج", en: "Customize theme ← Theme Settings ← product page ← Urgency messages below product info" },
    desc: {
      ar: "رسائل قصيرة تحت معلومات المنتج، مثل الكمية المتبقية أو تنبيه سريع.",
      en: "Short messages under the product info, such as remaining stock or a quick notice."
    }
  },
  {
    id: "sold-count", group: "product",
    ar: "عدد مرات الشراء المخصص", en: "Custom sold count",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← عدد مرات الشراء المخصص", en: "Customize theme ← Theme Settings ← product page ← Custom sold count" },
    desc: {
      ar: "عرض عدد مرات شراء مخصص لمنتجات محددة في صفحة المنتج.",
      en: "Shows a custom purchase count for selected products on the product page."
    }
  },
  {
    id: "options-wizard", group: "product",
    ar: "خطوات الخيارات المخصصة", en: "Custom options steps",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← خطوات الخيارات المخصصة", en: "Customize theme ← Theme Settings ← product page ← Custom options steps" },
    desc: {
      ar: "عرض خيارات المنتج على خطوات، مع صورة ووصف لكل اختيار.",
      en: "Shows product options as steps, with an image and description for each choice."
    }
  },
  {
    id: "bought-together", group: "product", image: "bought-together",
    ar: "غالباً ما يتم شراؤها معاً", en: "Frequently bought together",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← غالباً ما يتم شراؤها معاً", en: "Customize theme ← Theme Settings ← product page ← Frequently bought together" },
    desc: {
      ar: "منتجات موصى بها تظهر مع المنتج الأساسي ليضيفها العميل معاً.",
      en: "Recommended products shown with the main product so the customer can add them together."
    }
  },
  {
    id: "under-title-features", group: "product", image: "under-title-features",
    ar: "مميزات تحت اسم المنتج", en: "Features under product name",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← مميزات تحت اسم المنتج", en: "Customize theme ← Theme Settings ← product page ← Features under product name" },
    desc: {
      ar: "أيقونات ومميزات قصيرة تحت اسم المنتج، لكل المنتجات أو لمجموعات محددة.",
      en: "Short feature icons under the product name, for all products or selected groups."
    }
  },
  {
    id: "product-faqs", group: "product", image: "product-faqs",
    ar: "الأسئلة الشائعة", en: "FAQs",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← الأسئلة الشائعة", en: "Customize theme ← Theme Settings ← product page ← FAQs" },
    desc: {
      ar: "أسئلة وأجوبة تظهر في صفحة المنتج.",
      en: "Questions and answers shown on the product page."
    }
  },
  {
    id: "reactions", group: "product", image: "reactions",
    ar: "ردود الأفعال", en: "Customer reactions",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← ردود الأفعال", en: "Customize theme ← Theme Settings ← product page ← Customer reactions" },
    desc: {
      ar: "صور ردود أفعال العملاء المرتبطة بمنتجات محددة.",
      en: "Customer reaction images linked to selected products."
    }
  },
  {
    id: "videos-story", group: "product", image: "videos-story",
    ar: "عناصر فيديوهات", en: "Videos Items",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة المنتج ← عناصر فيديوهات", en: "Customize theme ← Theme Settings ← product page ← Videos Items" },
    desc: {
      ar: "فيديوهات قصيرة مرتبطة بمنتجات محددة داخل صفحة المنتج.",
      en: "Short videos linked to selected products on the product page."
    }
  },
  {
    id: "size-guide", group: "product", image: "size-guide",
    ar: "دليل المقاسات", en: "Size guide",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← دليل المقاسات", en: "Customize theme ← Theme Settings ← Size guide" },
    desc: {
      ar: "دليل مقاسات بصورة أو نص، مع نافذة اعرف مقاسك.",
      en: "A size guide as an image or text, plus the find-your-size dialog."
    },
    media: [
      { ar: "صورة جدول المقاسات", en: "Size chart image", size: { ar: "صورة الجدول داخل القائمة", en: "The chart image inside the panel" } }
    ]
  },
  {
    id: "product-videos", group: "product",
    ar: "فيديوهات للمنتجات", en: "products videos",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← فيديوهات للمنتجات", en: "Customize theme ← Theme Settings ← products videos" },
    desc: {
      ar: "ربط فيديو بمنتج معيّن ليظهر في صفحة المنتج.",
      en: "Attach a video to a specific product so it appears on the product page."
    }
  },

  {
    id: "category-page", group: "pages", image: "category-page",
    ar: "صفحة التصنيف", en: "Category page",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة التصنيف", en: "Customize theme ← Theme Settings ← Category page" },
    desc: {
      ar: "ترتيب المنتجات، وطريقة عرض المزيد، والتصنيفات الفرعية. ينطبق عرض المزيد أيضاً على صفحة كل المنتجات.",
      en: "Product sorting, how more products load, and subcategories. The load-more style also applies to the all-products page."
    }
  },
  {
    id: "category-slider", group: "pages", image: "category-page",
    ar: "سلايدر صور للتصنيفات", en: "Category image slider",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة التصنيف", en: "Customize theme ← Theme Settings ← Category page" },
    desc: {
      ar: "سلايدر صور يظهر في صفحات تصنيفات محددة.",
      en: "An image slider shown on selected category pages."
    },
    media: [
      { ar: "الصورة", en: "Image", desktop: "1669 × 668", mobile: "768 × 566" }
    ]
  },
  {
    id: "category-banners", group: "pages", image: "category-page",
    ar: "بانرات للتصنيفات", en: "Category banners",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة التصنيف", en: "Customize theme ← Theme Settings ← Category page" },
    desc: {
      ar: "بانرات تظهر في صفحات تصنيفات محددة.",
      en: "Banners shown on selected category pages."
    },
    media: [
      { ar: "الصورة", en: "Image", desktop: "2881 × 961", mobile: "768 × 983" }
    ]
  },
  {
    id: "brands-categories", group: "pages",
    ar: "ماركات التصنيفات", en: "Brands categories",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← ماركات التصنيفات", en: "Customize theme ← Theme Settings ← Brands categories" },
    desc: {
      ar: "صور ماركات مرتبطة بالتصنيفات.",
      en: "Brand images linked to categories."
    }
  },
  {
    id: "cart-page", group: "pages", image: "cart-page",
    ar: "صفحة السلة", en: "cart page",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← صفحة السلة", en: "Customize theme ← Theme Settings ← cart page" },
    desc: {
      ar: "بانرات صفحة السلة، ومزايا إضافية، ومنتجات مقترحة في السلة.",
      en: "Cart page banners, extra features, and suggested products in the cart."
    },
    media: [
      { ar: "صورة بانر السلة", en: "Cart banner image", desktop: "2881 × 961", mobile: "768 × 983" }
    ]
  },

  {
    id: "offer-modals", group: "popups", image: "offer-modals",
    ar: "نوافذ العروض المنبثقة", en: "Offer Modals",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← نوافذ العروض المنبثقة", en: "Customize theme ← Theme Settings ← Offer Modals" },
    desc: {
      ar: "نافذة عرض بصورة، ويمكن ربط الزر بنسخ كود كوبون.",
      en: "An offer popup with an image. The button can copy a coupon code."
    },
    media: [
      { ar: "صورة العرض", en: "Offer image", size: "800 × 800" }
    ]
  },
  {
    id: "cart-popup", group: "popups",
    ar: "نافذة منبثقة عند الاضافة الى السلة", en: "Popup when adding to cart",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← نافذة منبثقة عند الاضافة الى السلة", en: "Customize theme ← Theme Settings ← Popup when adding to cart" },
    desc: {
      ar: "إعلان يظهر بعد الإضافة للسلة، مع إمكانية تحديد المنتجات أو التصنيفات.",
      en: "An ad shown after adding to cart, with optional product or category limits."
    }
  },
  {
    id: "purchase-popup", group: "popups", image: "purchase-popup",
    ar: "إشعار مشتريات جانبي", en: "Side purchase popup",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← إشعار مشتريات جانبي", en: "Customize theme ← Theme Settings ← Side purchase popup" },
    desc: {
      ar: "إشعار جانبي بالمشتريات، مع التحكم في التوقيت ومكان الظهور.",
      en: "A side purchase notice, with control over timing and position."
    }
  },
  {
    id: "cart-upsell", group: "popups", image: "cart-upsell",
    ar: "قد يعجبك أيضاً (بعد الإضافة للسلة)", en: "You may also like (after add to cart)",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← قد يعجبك أيضاً (بعد الإضافة للسلة)", en: "Customize theme ← Theme Settings ← You may also like (after add to cart)" },
    desc: {
      ar: "نافذة منتجات مقترحة تظهر بعد الإضافة للسلة.",
      en: "A suggested-products popup shown after adding to cart."
    }
  },

  {
    id: "whatsapp", group: "extras", image: "whatsapp",
    ar: "زر الواتساب", en: "WhatsApp button",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← زر الواتساب", en: "Customize theme ← Theme Settings ← WhatsApp button" },
    desc: {
      ar: "زر واتساب عائم: المظهر والموضع، والرسالة والرابط، والمسافات.",
      en: "A floating WhatsApp button: appearance and position, message and link, and spacing."
    }
  },
  {
    id: "app-banner", group: "extras",
    ar: "بانر تحميل التطبيق", en: "App download banner",
    path: { ar: "تخصيص الثيم ← اعدادات الثيم ← بانر تحميل التطبيق", en: "Customize theme ← Theme Settings ← App download banner" },
    desc: {
      ar: "بانر لتحميل التطبيق مع صورة التطبيق أو الشعار وروابط المتاجر.",
      en: "A banner for downloading the app, with the app image or logo and store links."
    }
  }
];
