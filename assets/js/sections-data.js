const CATEGORIES = [
  { id: "sliders", ar: "السلايدرات والبانرات", en: "Sliders & Banners" },
  { id: "products", ar: "عناصر المنتجات", en: "Products" },
  { id: "categories", ar: "التصنيفات والروابط", en: "Categories & Links" },
  { id: "media", ar: "الصور والفيديو", en: "Media" },
  { id: "brands", ar: "الماركات والشعارات", en: "Brands & Logos" },
  { id: "content", ar: "المحتوى والمعلومات", en: "Content & Info" }
];

const SECTIONS = [
  {
    id: "slider-imgs", cat: "sliders",
    ar: "سلايدر صور", en: "Images Slider",
    desc: {
      ar: "سلايدر صور بعرض الصفحة مع صورة مستقلة للجوال ورابط لكل شريحة.",
      en: "Full-width image slider with a dedicated mobile image and a link for each slide."
    },
    media: [
      { type: "image", label: { ar: "صورة الشريحة", en: "Slide image" }, desktop: "1669 × 668", mobile: "768 × 566" }
    ]
  },
  {
    id: "main-slider", cat: "sliders",
    ar: "اسلايدر ونصوص", en: "Slider with Texts",
    desc: {
      ar: "شرائح تجمع بين صورة ونصوص وزر، مع إمكانية إضافة صورة خلفية لكل شريحة.",
      en: "Slides combining an image, texts and a button, with an optional background image per slide."
    },
    media: [
      { type: "image", label: { ar: "صورة الشريحة", en: "Slide image" }, size: "634 × 372" },
      { type: "image", label: { ar: "صورة خلفية الشريحة (اختياري)", en: "Slide background (optional)" }, size: { ar: "عرض 1920px", en: "1920px wide" } }
    ]
  },
  {
    id: "spicial-slider", cat: "sliders",
    ar: "اسلايدر مميز", en: "Special Slider",
    desc: {
      ar: "سلايدر رئيسي بتصميم مميز يدعم الصور والفيديو مع نسخة مستقلة للجوال.",
      en: "Distinctive hero slider supporting images and videos, with separate mobile versions."
    },
    media: [
      { type: "image", label: { ar: "صورة الشريحة", en: "Slide image" }, desktop: "1669 × 817", mobile: "768 × 983" },
      { type: "video", label: { ar: "فيديو الشريحة (MP4)", en: "Slide video (MP4)" }, desktop: "1669 × 817", mobile: "768 × 983" }
    ]
  },
  {
    id: "banners", cat: "sliders",
    ar: "بانرات", en: "Banners",
    desc: {
      ar: "بانرات إعلانية بعرض كامل أو عدة بانرات في الصف مع التحكم في عددها على الكمبيوتر والجوال.",
      en: "Full-width promo banners or several per row, with separate per-row counts for desktop and mobile."
    },
    media: [
      { type: "image", label: { ar: "صورة البانر", en: "Banner image" }, desktop: "2881 × 961", mobile: "768 × 983" }
    ]
  },
  {
    id: "banner-grid", cat: "sliders",
    ar: "عناصر بنرات", en: "banners items",
    desc: {
      ar: "شبكة بانرات متناسقة لعرض العروض أو التصنيفات المميزة.",
      en: "A balanced grid of banners for offers or featured categories."
    },
    media: [
      { type: "image", label: { ar: "صورة البانر", en: "Banner image" }, size: "1132 × 792" }
    ]
  },
  {
    id: "offers", cat: "sliders",
    ar: "خصومات شكل 2", en: "Discounts Style 2",
    desc: {
      ar: "قسم ترويجي يجمع صورة ونصوص وزر لإبراز الخصومات والعروض.",
      en: "Promotional block with an image, texts and a button to highlight discounts."
    },
    media: [
      { type: "image", label: { ar: "صورة العرض", en: "Offer image" }, size: "550 × 400" }
    ]
  },
  {
    id: "deal-days", cat: "sliders",
    ar: "العروض والخصومات", en: "deal days",
    desc: {
      ar: "بانر عروض مع عداد تنازلي حتى تاريخ انتهاء العرض.",
      en: "Deal banner with a countdown timer to the offer end date."
    },
    media: [
      {
        type: "image", label: { ar: "صورة خلفية البانر", en: "Banner background" }, size: "2640 × 560",
        note: {
          ar: "تظهر بارتفاع 280px على الكمبيوتر و200px على الجوال، ويمكن تعديل الارتفاع من إعدادات العنصر.",
          en: "Displayed at 280px tall on desktop and 200px on mobile; height is adjustable in the section settings."
        }
      }
    ]
  },
  {
    id: "compare-content", cat: "sliders",
    ar: "مقارنة", en: "Compare",
    desc: {
      ar: "مقارنة تفاعلية بين صورتين (قبل / بعد) بسحب المؤشر، مع شعار اختياري في المنتصف.",
      en: "Interactive before / after comparison with a draggable handle and an optional center logo."
    },
    media: [
      {
        type: "image", label: { ar: "صورة قبل / صورة بعد", en: "Before / after images" }, size: "1200 × 1200",
        note: { ar: "يجب أن تكون الصورتان بنفس المقاس تماماً.", en: "Both images must have exactly the same size." }
      },
      {
        type: "icon", label: { ar: "شعار المنتصف (اختياري)", en: "Center logo (optional)" }, size: "400 × 400",
        note: { ar: "PNG بخلفية شفافة.", en: "Transparent PNG." }
      }
    ]
  },
  {
    id: "advertisement-bar", cat: "sliders",
    ar: "شريط متحرك", en: "Moving bar",
    desc: {
      ar: "شريط إعلاني متحرك لعرض رسائل قصيرة مع أيقونات.",
      en: "Scrolling announcement bar for short messages with icons."
    },
    media: [
      {
        type: "icon", label: { ar: "أيقونة الإعلان", en: "Announcement icon" }, size: "52 × 52",
        note: { ar: "تظهر بارتفاع 26px، ويفضل PNG أو SVG بخلفية شفافة.", en: "Displayed at 26px tall; transparent PNG or SVG preferred." }
      }
    ]
  },

  {
    id: "products-section", cat: "products",
    ar: "منتجات متحركة", en: "Products slider",
    desc: {
      ar: "سلايدر منتجات من تصنيف أو قائمة مختارة مع أسهم وتشغيل تلقائي.",
      en: "Product carousel from a category or a hand-picked list, with arrows and autoplay."
    },
    media: []
  },
  {
    id: "fixed-products", cat: "products",
    ar: "منتجات ثابتة", en: "Fixed products",
    desc: {
      ar: "شبكة منتجات ثابتة مع إمكانية تحويلها إلى سلايدر على الجوال.",
      en: "Static product grid that can switch to a slider on mobile."
    },
    media: []
  },
  {
    id: "tabs-products", cat: "products",
    ar: "منتجات بتبويبات", en: "Tabbed Products",
    desc: {
      ar: "عرض عدة مجموعات من المنتجات في تبويبات يتنقل بينها العميل.",
      en: "Several product groups shown in tabs the customer can switch between."
    },
    media: []
  },
  {
    id: "category-products-section", cat: "products",
    ar: "منتجات التصنيف", en: "Category products",
    desc: {
      ar: "عرض منتجات تصنيف محدد مع زر «عرض المزيد».",
      en: "Products from a selected category with a “View more” button."
    },
    media: []
  },
  {
    id: "spicial-products", cat: "products",
    ar: "منتجات مميزة", en: "Special products",
    desc: {
      ar: "عرض منتجات مختارة بتصميم بطاقات مميز.",
      en: "Selected products displayed with a distinctive card design."
    },
    media: []
  },
  {
    id: "products-with-bg", cat: "products",
    ar: "منتجات مع خلفية", en: "Products with background",
    desc: {
      ar: "سلايدر منتجات فوق صورة أو لون خلفية مخصص.",
      en: "Product carousel over a custom background image or color."
    },
    media: [
      {
        type: "image", label: { ar: "صورة الخلفية", en: "Background image" }, size: { ar: "عرض 1920px", en: "1920px wide" },
        note: { ar: "تغطي القسم بالكامل، فتجنب وضع عناصر مهمة على أطراف الصورة.", en: "Covers the whole section, so keep important details away from the edges." }
      }
    ]
  },
  {
    id: "banner-with-products", cat: "products",
    ar: "بنر ومنتجات", en: "banner with products",
    desc: {
      ar: "صورة أو فيديو جانبي بجوار سلايدر منتجات.",
      en: "A side image or video next to a product carousel."
    },
    media: [
      { type: "image", label: { ar: "الصورة", en: "Image" }, size: "727 × 1000" },
      { type: "video", label: { ar: "الفيديو (بديل للصورة)", en: "Video (instead of image)" }, size: "727 × 1000" }
    ]
  },
  {
    id: "video-with-products", cat: "products",
    ar: "فيديو ومنتجات", en: "Video with Products",
    desc: {
      ar: "فيديو عمودي بجوار سلايدر منتجات، مع إمكانية عكس الاتجاه.",
      en: "A vertical video next to a product carousel, with optional reversed layout."
    },
    media: [
      { type: "video", label: { ar: "الفيديو", en: "Video" }, size: "727 × 1000" }
    ]
  },
  {
    id: "points-products", cat: "products",
    ar: "منتجات على الصورة", en: "Products on Image",
    desc: {
      ar: "صورة تفاعلية بنقاط تظهر المنتجات عند الضغط عليها، مع دعم عدة مشاهد.",
      en: "Interactive image with hotspots that reveal products, supporting multiple scenes."
    },
    media: [
      { type: "image", label: { ar: "صورة المشهد", en: "Scene image" }, size: "1669 × 700" }
    ]
  },
  {
    id: "product-rail", cat: "products",
    ar: "علاقة المنتجات", en: "Product rail",
    desc: {
      ar: "منتجات معلّقة على علاقة، مع إمكانية قلب القطعة لعرض صورتها الجانبية.",
      en: "Products hanging on a rail, with an optional side view for each item."
    },
    media: [
      {
        type: "image", label: { ar: "صورة أمامية مخصصة (اختياري)", en: "Custom front image (optional)" }, size: "600 × 1200",
        note: { ar: "PNG أو WebP بخلفية شفافة. لو فاضية تظهر صورة المنتج.", en: "Transparent PNG or WebP. Leave empty to use the product image." }
      },
      {
        type: "image", label: { ar: "صورة جانبية (اختياري)", en: "Side image (optional)" }, size: "600 × 1200",
        note: { ar: "المنتج من الجنب بخلفية شفافة. لو فاضية تظهر الصورة الثانية للمنتج.", en: "Side view on a transparent background. Leave empty to use the product's second image." }
      }
    ]
  },
  {
    id: "featured-product", cat: "products",
    ar: "منتج مميز", en: "Featured product",
    desc: {
      ar: "عرض منتج واحد بتفاصيله وصوره وزر الإضافة للسلة مباشرة.",
      en: "Showcases a single product with its details, gallery and add-to-cart button."
    },
    media: []
  },

  {
    id: "category-section", cat: "categories",
    ar: "التصنيفات", en: "categories",
    desc: {
      ar: "عرض تصنيفات المتجر تلقائياً بصورها المضافة من لوحة التحكم.",
      en: "Automatically lists store categories using their images from the dashboard."
    },
    media: []
  },
  {
    id: "category-list", cat: "categories",
    ar: "تصنيفات ثابتة", en: "static categories",
    desc: {
      ar: "تصنيفات مخصصة بصور وروابط تختارها يدوياً.",
      en: "Custom categories with images and links you set manually."
    },
    media: [
      { type: "image", label: { ar: "صورة التصنيف", en: "Category image" }, size: "200 × 200" }
    ]
  },
  {
    id: "spicial-categories", cat: "categories",
    ar: "تصنيفات ومميزات", en: "Categories and Features",
    desc: {
      ar: "صورة رئيسية مع مجموعة تصنيفات أو مميزات بصور دائرية.",
      en: "A main image with a set of categories or features in circular images."
    },
    media: [
      { type: "image", label: { ar: "الصورة الرئيسية", en: "Main image" }, size: "360 × 350" },
      { type: "image", label: { ar: "صورة كل تصنيف", en: "Category image" }, size: "300 × 300" }
    ]
  },
  {
    id: "quick-links", cat: "categories",
    ar: "روابط سريعة", en: "quick links",
    desc: {
      ar: "روابط سريعة بصور صغيرة للانتقال إلى التصنيفات أو الصفحات.",
      en: "Quick links with small images leading to categories or pages."
    },
    media: [
      { type: "image", label: { ar: "صورة الرابط", en: "Link image" }, size: "136 × 200" }
    ]
  },
  {
    id: "category-style2", cat: "categories",
    ar: "روابط سريعة شكل 2", en: "quick links style 2",
    desc: {
      ar: "بطاقات روابط بصور كبيرة وعناوين واضحة.",
      en: "Link cards with large images and clear titles."
    },
    media: [
      { type: "image", label: { ar: "صورة الرابط", en: "Link image" }, size: "600 × 496" }
    ]
  },
  {
    id: "category-style3", cat: "categories",
    ar: "روابط سريعة شكل 3", en: "quick links style 3",
    desc: {
      ar: "شكل بديل لبطاقات الروابط بتوزيع مختلف.",
      en: "An alternative link-card layout."
    },
    media: [
      { type: "image", label: { ar: "صورة الرابط", en: "Link image" }, size: "600 × 496" }
    ]
  },
  {
    id: "informative", cat: "categories",
    ar: "روابط ومميزات", en: "Links and Features",
    desc: {
      ar: "صورة رئيسية تحيط بها عناصر مميزات أو روابط بأيقونات.",
      en: "A main image surrounded by feature or link items with icons."
    },
    media: [
      { type: "image", label: { ar: "الصورة الرئيسية", en: "Main image" }, size: "446 × 500" },
      { type: "icon", label: { ar: "أيقونة العنصر", en: "Item icon" }, size: "80 × 80" }
    ]
  },

  {
    id: "images-square", cat: "media",
    ar: "صور مربعة", en: "Images Square",
    desc: {
      ar: "شبكة صور مربعة مع عناوين وروابط اختيارية.",
      en: "Grid of square images with optional titles and links."
    },
    media: [
      { type: "image", label: { ar: "الصورة", en: "Image" }, size: "1000 × 1000" }
    ]
  },
  {
    id: "gallery", cat: "media",
    ar: "مجموعة صور", en: "Photo Collection",
    desc: {
      ar: "معرض صور مع نصوص فوق الصورة أو أسفلها.",
      en: "Image gallery with captions over or below each image."
    },
    media: [
      { type: "image", label: { ar: "الصورة", en: "Image" }, size: "400 × 533" }
    ]
  },
  {
    id: "stagger-showcase", cat: "media",
    ar: "عرض متدرج", en: "Stagger showcase",
    desc: {
      ar: "أعمدة صور بتأثير متدرج وحركة عند التمرير.",
      en: "Staggered image columns that animate on scroll."
    },
    media: [
      { type: "image", label: { ar: "صورة العمود", en: "Column image" }, size: "400 × 520" }
    ]
  },
  {
    id: "feature-image-tabs", cat: "media",
    ar: "مميزات مع صور", en: "Features with images",
    desc: {
      ar: "قائمة مميزات تتغير الصورة المعروضة مع كل عنصر منها.",
      en: "A features list where the displayed image changes with each item."
    },
    media: [
      { type: "image", label: { ar: "صورة الميزة", en: "Feature image" }, size: "600 × 700" }
    ]
  },
  {
    id: "video", cat: "media",
    ar: "فيديو", en: "Video",
    desc: {
      ar: "فيديو بعرض الصفحة مع نسخة مخصصة للجوال.",
      en: "Full-width video with a dedicated mobile version."
    },
    media: [
      { type: "video", label: { ar: "الفيديو", en: "Video" }, desktop: "1669 × 771", mobile: "768 × 566" }
    ]
  },
  {
    id: "videos-story", cat: "media",
    ar: "عناصر فيديوهات", en: "Videos Items",
    desc: {
      ar: "فيديوهات عمودية بأسلوب الريلز مع ربط المنتجات، وتدعم رفع MP4 وروابط YouTube وTikTok.",
      en: "Reels-style vertical videos with linked products; supports MP4 uploads, YouTube and TikTok links."
    },
    media: [
      {
        type: "video", label: { ar: "الفيديو", en: "Video" }, size: "1080 × 1920",
        note: { ar: "فيديو عمودي بنسبة 9:16.", en: "Vertical 9:16 video." }
      },
      { type: "image", label: { ar: "صورة الغلاف", en: "Cover image" }, size: "540 × 960" }
    ]
  },
  {
    id: "stories", cat: "media",
    ar: "قصص المتجر", en: "Stories",
    desc: {
      ar: "قصص دائرية بأسلوب إنستجرام تحتوي على صور وفيديوهات.",
      en: "Instagram-style circular stories containing images and videos."
    },
    media: [
      {
        type: "image", label: { ar: "صورة غلاف القصة", en: "Story cover" }, size: "152 × 152",
        note: { ar: "تظهر دائرية بقطر 76px.", en: "Displayed as a 76px circle." }
      },
      { type: "image", label: { ar: "صورة داخل القصة", en: "Story image" }, size: "1080 × 1920" },
      {
        type: "video", label: { ar: "فيديو داخل القصة", en: "Story video" }, size: "1080 × 1920",
        note: { ar: "عمودي بنسبة 9:16.", en: "Vertical 9:16." }
      }
    ]
  },

  {
    id: "brands", cat: "brands",
    ar: "الماركات", en: "Brands",
    desc: {
      ar: "شعارات الماركات في سلايدر مع رابط لكل ماركة.",
      en: "Brand logos in a carousel, each with its own link."
    },
    media: [
      {
        type: "icon", label: { ar: "شعار الماركة", en: "Brand logo" }, size: "250 × 250",
        note: { ar: "PNG بخلفية شفافة.", en: "Transparent PNG." }
      }
    ]
  },
  {
    id: "brands-style-2", cat: "brands",
    ar: "عناصر متحركة", en: "Animated elements",
    desc: {
      ar: "شريط شعارات يتحرك بشكل مستمر.",
      en: "A continuously scrolling strip of logos."
    },
    media: [
      {
        type: "icon", label: { ar: "الشعار", en: "Logo" }, size: { ar: "ارتفاع 200px", en: "200px tall" },
        note: { ar: "يظهر بارتفاع 100px والعرض تلقائي، ويفضل PNG بخلفية شفافة.", en: "Displayed 100px tall with automatic width; transparent PNG preferred." }
      }
    ]
  },

  {
    id: "about-us", cat: "content",
    ar: "من نحن", en: "About Us",
    desc: {
      ar: "تعريف بالمتجر بنص مع صورة أو فيديو.",
      en: "Introduce the store with text plus an image or video."
    },
    media: [
      { type: "image", label: { ar: "الصورة", en: "Image" }, size: "1000 × 1000" },
      { type: "video", label: { ar: "الفيديو (بديل للصورة)", en: "Video (instead of image)" }, size: "1000 × 1000" }
    ]
  },
  {
    id: "features-section", cat: "content",
    ar: "خصائص المتجر", en: "store features",
    desc: {
      ar: "أيقونات تعرض مزايا المتجر مثل الشحن السريع والدفع الآمن.",
      en: "Icons highlighting store perks such as fast shipping and secure payment."
    },
    media: [
      {
        type: "icon", label: { ar: "أيقونة الخاصية", en: "Feature icon" }, size: "60 × 60",
        note: { ar: "أو أكبر بنفس النسبة، ويفضل PNG أو SVG بخلفية شفافة.", en: "Or larger at the same ratio; transparent PNG or SVG preferred." }
      }
    ]
  },
  {
    id: "stats-numbers", cat: "content",
    ar: "إنجازات في أرقام", en: "Stats in numbers",
    desc: {
      ar: "أرقام وإحصائيات بعداد متحرك.",
      en: "Figures and statistics with animated counters."
    },
    media: []
  },
  {
    id: "customer-experiences", cat: "content",
    ar: "تجارب العملاء", en: "Customer experiences",
    desc: {
      ar: "بطاقات تجارب العملاء بصورة قبل وبعد، مع ربط كل تجربة بمنتج.",
      en: "Customer experience cards with before and after images, each linked to a product."
    },
    media: [
      {
        type: "image", label: { ar: "الصورة قبل / الصورة بعد", en: "Before / after images" }, size: "500 × 500",
        note: { ar: "يفضل أن تكون الصورتان بنفس المقاس.", en: "Both images should be the same size." }
      }
    ]
  },
  {
    id: "voice-testimonials", cat: "content",
    ar: "تجارب العملاء الصوتية", en: "Voice testimonials",
    desc: {
      ar: "تسجيلات صوتية لتجارب العملاء مع نص قصير لكل تسجيل.",
      en: "Customer voice recordings, each with a short caption."
    },
    media: [
      {
        type: "link", label: { ar: "رابط الملف الصوتي", en: "Audio file URL" }, size: { ar: "رابط ملف MP3", en: "MP3 file link" },
        note: { ar: "لا يحتاج رفع صور.", en: "No image upload is required." }
      }
    ]
  },
  {
    id: "testimonials", cat: "content",
    ar: "أراء العملاء", en: "Testimonials",
    desc: {
      ar: "عرض تقييمات العملاء من المتجر في سلايدر.",
      en: "Customer reviews from the store shown in a carousel."
    },
    media: []
  },
  {
    id: "blogs", cat: "content",
    ar: "المدونة", en: "blogs",
    desc: {
      ar: "أحدث مقالات المدونة في سلايدر.",
      en: "Latest blog articles in a carousel."
    },
    media: [
      { type: "image", label: { ar: "صورة المقال", en: "Article image" }, size: "700 × 700" }
    ]
  },
  {
    id: "faqs", cat: "content",
    ar: "الأسئلة الشائعة", en: "Faqs",
    desc: {
      ar: "أسئلة وأجوبة قابلة للطي.",
      en: "Collapsible questions and answers."
    },
    media: []
  },
  {
    id: "branches", cat: "content",
    ar: "الفروع", en: "branches",
    desc: {
      ar: "فروع المتجر مقسمة حسب الدول مع خرائط Google.",
      en: "Store branches grouped by country with Google Maps."
    },
    media: [
      { type: "image", label: { ar: "علم الدولة (اختياري)", en: "Country flag (optional)" }, size: "44 × 32" },
      {
        type: "link", label: { ar: "الخريطة", en: "Map" }, size: { ar: "رابط Google Maps", en: "Google Maps link" },
        note: { ar: "يمكن لصق كود iframe أو رابط الموقع مباشرة.", en: "Paste an iframe embed code or the location link." }
      }
    ]
  },
  {
    id: "contact-us", cat: "content",
    ar: "تواصل معنا", en: "contact us",
    desc: {
      ar: "بيانات ووسائل التواصل مع المتجر.",
      en: "Store contact details and channels."
    },
    media: []
  }
];
