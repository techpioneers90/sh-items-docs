const fs = require("fs");
const path = require("path");

const THEME = "E:/Work/My work/sh-z-v";
const OUT = path.join(__dirname, "..", "assets", "js", "feature-settings.js");

const GROUP_OWNER = {
  colors: "colors",
  fonts: "fonts",
  general: "general",
  loading_page: "loading-page",
  header_setting: "header-style",
  footer_setting: "footer-look",
  side_menu_settings: "side-menu",
  product_card: "product-card",
  product_countdown: "product-countdown",
  product_single: "product-page",
  categories_page: "category-page",
  cart_page: "cart-page",
  offer_modals: "offer-modals",
  Popup_cart: "cart-popup",
  recent_purchase_popup: "purchase-popup",
  cart_upsell: "cart-upsell",
  whatsapp: "whatsapp",
  size_guide: "size-guide",
  app_download_banner: "app-banner",
  products_videos: "product-videos",
  brands_categories: "brands-categories",
  announcement_bar: "announcement-bar",
  about_us: "footer-about",
  links_1: "footer-links",
  links_2: "footer-help",
  contact_us: "footer-contact"
};

const CLAIM = {
  section_reveal: "section-reveal",
  title_border: "title-border",
  head_scripts: "scripts",
  body_top_scripts: "scripts",
  body_bottom_scripts: "scripts",
  header_logo: "header-logos",
  another_logo: "header-logos",
  transparent_logo: "header-logos",
  logo_height: "header-logos",
  logo_height_mobile: "header-logos",
  mega_menu: "mega-menu",
  items_appear_in_search_menu: "search-menu",
  search_menu_products: "search-menu",
  header_cta: "header-cta",
  promotional_box: "header-promo",
  variants_select_on_card: "product-options",
  auto_select_options: "product-options",
  product_options_style: "product-options",
  options_title: "product-options",
  products_variables: "product-options",
  products_colors_list: "product-options",
  text_box_option_colors: "product-options",
  ticker_settings: "product-ticker",
  cashback: "cashback",
  product_tabs: "product-tabs",
  detail_sections: "detail-sections",
  promotional_badge: "promo-badge",
  product_urgency_messages: "urgency",
  custom_sold_count: "sold-count",
  custom_fields_wizard: "options-wizard",
  product_bought_together: "bought-together",
  under_title_features: "under-title-features",
  product_page_faqs: "product-faqs",
  customer_reactions: "reactions",
  videos_story: "videos-story",
  category_images_slider_sections: "category-slider",
  category_banners_sections: "category-banners"
};

function labelOf(item) {
  const label = item.label || item.name || {};
  const ar = label.ar || "";
  const en = label.en || "";
  if (!ar && !en) return null;
  return { ar: ar || en, en: en || ar };
}

function addLabel(bucket, item) {
  const label = labelOf(item);
  if (!label) return;
  const key = label.ar + "|" + label.en;
  if (bucket.seen.has(key)) return;
  bucket.seen.add(key);
  bucket.labels.push(label);
}

function addTerms(bucket, item) {
  for (const opt of item.options || []) {
    const label = labelOf(opt);
    if (!label) continue;
    bucket.terms.add(label.ar);
    bucket.terms.add(label.en);
  }
}

function collect(settings, bucket) {
  for (const item of settings || []) {
    addLabel(bucket, item);
    addTerms(bucket, item);
    if (item.settings) collect(item.settings, bucket);
  }
}

function bucket() {
  return { labels: [], terms: new Set(), seen: new Set() };
}

function assign(map, id) {
  if (!map[id]) map[id] = bucket();
  return map[id];
}

function walkGroup(group, map) {
  const fallback = GROUP_OWNER[group.id];
  if (!fallback) throw new Error("No owner for group " + group.id);

  for (const item of group.settings || []) {
    const owner = CLAIM[item.id] || fallback;
    const target = assign(map, owner);
    addLabel(target, item);
    addTerms(target, item);

    for (const child of item.settings || []) {
      if (CLAIM[child.id] && CLAIM[child.id] !== owner) {
        const childTarget = assign(map, CLAIM[child.id]);
        addLabel(childTarget, child);
        addTerms(childTarget, child);
        collect(child.settings, childTarget);
      } else {
        addLabel(target, child);
        addTerms(target, child);
        collect(child.settings, target);
      }
    }
  }
}

function load(file) {
  return JSON.parse(fs.readFileSync(path.join(THEME, file), "utf8"));
}

const map = {};
for (const file of ["layout.schema.json", "header.schema.json", "footer.schema.json"]) {
  for (const group of load(file).groups) walkGroup(group, map);
}

const out = {};
let labelCount = 0;
for (const [id, data] of Object.entries(map)) {
  out[id] = {
    labels: data.labels,
    terms: [...data.terms]
  };
  labelCount += data.labels.length;
}

const missing = Object.values(GROUP_OWNER).filter((id) => !out[id] || !out[id].labels.length);
if (missing.length) {
  console.error("Missing settings for", missing.join(", "));
  process.exit(1);
}

fs.writeFileSync(OUT, "const FEATURE_SETTINGS = " + JSON.stringify(out, null, 2) + ";\n");
console.log("Wrote", OUT);
console.log("features", Object.keys(out).length, "labels", labelCount);
