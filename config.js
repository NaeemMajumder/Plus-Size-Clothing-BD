// ============================================================
//  OXIVOS MASTER TEMPLATE — CONFIG FILE
//  শুধু এই file টা edit করুন। বাকি সব automatically বদলাবে।
// ============================================================

const CONFIG = {
  // ── BRAND ────────────────────────────────────────────────
  brandName: "Plus Size Clothing BD",
  tagline: "Original Export Items | Size Up to 10XL",
  logo: "assets/images/logo.jpg", // logo image path দিন, খালি রাখলে brand name দেখাবে
  favicon: "assets/images/logo.jpg", // favicon path (optional)

  // ── HERO ─────────────────────────────────────────────────
  heroHeading: "Find Your Perfect Fit,\nNo Compromise.",
  heroSubtext:
    "Premium export quality clothing specifically designed for plus-size comfort.",
  heroCTA: "Shop Collection",
  heroCTA2: "View All Items",
  heroBg: "assets/images/hero.jpg", // hero background image

  // ── COLORS ───────────────────────────────────────────────
  primaryColor: "#000000", // main dark / brand color
  secondaryColor: "#FFD700", // accent / highlight color
  accentColor: "#28a745", // badge, sale, hot tag color
  bgColor: "#ffffff", // page background
  textColor: "#1a1a1a", // main text color
  mutedColor: "#757575", // secondary text / muted

  // ── FONTS ─────────────────────────────────────────────────
  // Google Fonts থেকে যেকোনো font name দিতে পারবেন
  fontHeading: "Montserrat", // heading font
  fontBody: "Inter", // body / paragraph font
  fontAccent: "Playfair Display", // special accent / quote font

  // ── ANNOUNCEMENT BAR ─────────────────────────────────────
  announcementText:
    "📢 We do sell original export items up to 10XL! Visit our Uttara showroom.",
  showAnnouncement: true,

  // ── NAVIGATION ───────────────────────────────────────────
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "T-Shirts", href: "#categories" },
    { label: "Polo Shirts", href: "#categories" },
    { label: "Pants", href: "#categories" },
    { label: "Showroom", href: "#contact" },
  ],

  // ── CATEGORIES ───────────────────────────────────────────
categories: [
    { label: "Premium Polos",   image: "assets/images/cat-polo.jpg",    href: "#" },
    { label: "Export T-Shirts", image: "assets/images/cat-tshirt.jpg",  href: "#" },
    { label: "Comfort Chinos",  image: "assets/images/cat-pants.jpg",   href: "#" },
    { label: "Headwear/Caps",   image: "assets/images/cat-caps.jpg",    href: "#" },
  ],

  // ── FEATURED PRODUCTS ────────────────────────────────────
featuredProducts: [
    { name: "Camo Print Plus Tee",  price: "৪৫০", oldPrice: "৬৫০", image: "assets/images/p1.jpg", badge: "Offer", href: "#" },
    { name: "Premium Stripe Polo",  price: "৭৫০", oldPrice: "",    image: "assets/images/p2.jpg", badge: "New", href: "#" },
    { name: "Classic Cotton Pant",  price: "১,২৫০", oldPrice: "১,৫০০", image: "assets/images/p3.jpg", badge: "Hot", href: "#" },
    { name: "Export Quality Joggers", price: "৯৯০",  oldPrice: "",    image: "assets/images/p4.jpg", badge: "",    href: "#" },
    { name: "Classic Cotton Pant",  price: "১,২৫০", oldPrice: "১,৫০০", image: "assets/images/p3.jpg", badge: "Hot", href: "#" },
    { name: "Export Quality Joggers", price: "৯৯০",  oldPrice: "",    image: "assets/images/p4.jpg", badge: "",    href: "#" },
  ],

  // ── NEW ARRIVALS ─────────────────────────────────────────
  newArrivals: [
    {
      name: "Acid Wash Hoodie",
      price: "১,৩৯০",
      image: "assets/images/n1.jpg",
      badge: "New",
      href: "#",
    },
    {
      name: "Wide Leg Cargo",
      price: "১,৪৯০",
      image: "assets/images/n2.jpg",
      badge: "New",
      href: "#",
    },
    {
      name: "Tie-Dye Long Sleeve",
      price: "৯৯০",
      image: "assets/images/n3.jpg",
      badge: "New",
      href: "#",
    },
    {
      name: "Utility Vest",
      price: "১,১৯০",
      image: "assets/images/n4.jpg",
      badge: "New",
      href: "#",
    },
  ],

  // ── USP STRIP ────────────────────────────────────────────
usps: [
    { icon: "🌍", title: "Export Quality",  subtitle: "Authentic surplus items" },
    { icon: "📏", title: "Size 2XL - 10XL", subtitle: "We have your size" },
    { icon: "📍", title: "Store Pickup",    subtitle: "Visit us at Uttara, Dhaka" },
    { icon: "🚚", title: "Fast Delivery",   subtitle: "Inside & Outside Dhaka" },
  ],

  // ── PROMO BANNER ─────────────────────────────────────────
  promoBg: "assets/images/hero.jpg",
  promoHeading: "End of Season Sale",
  promoSubtext: "Up to 50% off on selected items. Limited time only.",
  promoCTA: "Shop the Sale",
  promoHref: "#featured",

  // ── TESTIMONIALS ─────────────────────────────────────────
  testimonials: [
    {
      name: "Rafi Ahmed",
      city: "Dhaka",
      rating: 5,
      text: "Quality is insane for the price. The cargo pants fit perfectly and the fabric is super comfortable. Will definitely order again!",
    },
    {
      name: "Nusrat Jahan",
      city: "Chittagong",
      rating: 5,
      text: "Fast delivery and the hoodie looks exactly like the photo. Very impressed with the packaging too. 10/10 would recommend.",
    },
    {
      name: "Tanvir Hossain",
      city: "Sylhet",
      rating: 5,
      text: "Finally a Bangladeshi brand that actually delivers on quality. The bomber jacket is my new favorite piece.",
    },
    {
      name: "Mim Akter",
      city: "Rajshahi",
      rating: 4,
      text: "Loved the collection. Sizes are accurate and the material is premium. Customer service was very responsive.",
    },
  ],

  // ── GALLERY / INSTAGRAM ───────────────────────────────────
  galleryImages: [
    "assets/images/g1.jpg",
    "assets/images/g2.jpg",
    "assets/images/g3.jpg",
    "assets/images/g4.jpg",
    "assets/images/g5.jpg",
    "assets/images/g6.jpg",
  ],
  instagramHandle: "@plusizeclothingbd",

  // ── NEWSLETTER ───────────────────────────────────────────
  newsletterHeading: "Get 10% Off Your First Order",
  newsletterSubtext:
    "Subscribe to our newsletter for exclusive deals and new arrivals.",

  // ── CONTACT & SOCIAL ─────────────────────────────────────
whatsapp:   "8801611389555",
  phone:      "01611-389555",
  email:      "wholesalebazaarchothing@gmail.com",
  address:    "British Bari, Sector 15 Uttara, West side of Uttara Metro Station, Dhaka",
  instagram: "https://instagram.com/plusizeclothingbd1",
  facebook:   "https://facebook.com/PlusSizeClothingbd1",
  tiktok: "https://tiktok.com/@plusizeclothingbd1",

  // ── FOOTER ───────────────────────────────────────────────
footerTagline: "The ultimate destination for premium plus-size export clothing in Bangladesh.",
  copyright:     "© 2026 Plus Size Clothing BD. Maintained by Oxivos.",
  footerLinks: [
    { label: "About Us", href: "#" },
    { label: "Size Guide", href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Return Policy", href: "#" },
    { label: "Contact Us", href: "#" },
  ],

  // ── CURRENCY ─────────────────────────────────────────────
  currency: "৳",
};
