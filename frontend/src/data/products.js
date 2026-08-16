export const fallbackImage = "https://images.pexels.com/photos/29188569/pexels-photo-29188569.jpeg?auto=compress&w=400";

export const fashionUrls = [
  "https://images.pexels.com/photos/29188569/pexels-photo-29188569.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/34821054/pexels-photo-34821054.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/35324622/pexels-photo-35324622.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/7249739/pexels-photo-7249739.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/35790413/pexels-photo-35790413.jpeg?auto=compress&w=400&q=60"
];

export const accessoryUrls = [
  "https://images.pexels.com/photos/10288389/pexels-photo-10288389.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/29429395/pexels-photo-29429395.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/10288387/pexels-photo-10288387.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/10288389/pexels-photo-10288389.jpeg?auto=compress&w=400&q=60"
];

export const jewelryUrls = [
  "https://images.pexels.com/photos/177332/pexels-photo-177332.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/1453008/pexels-photo-1453008.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/248077/pexels-photo-248077.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/2735970/pexels-photo-2735970.jpeg?auto=compress&w=400&q=60"
];

export const bagUrls = [
  "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/2005116/pexels-photo-2005116.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/934673/pexels-photo-934673.jpeg?auto=compress&w=400&q=60"
];

export const digitalProductUrls = [
  "https://images.pexels.com/photos/11035471/pexels-photo-11035471.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/3826678/pexels-photo-3826678.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&w=400&q=60"
];

export const bundleUrls = [
  "https://images.pexels.com/photos/29188569/pexels-photo-29188569.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/6368501/pexels-photo-6368501.jpeg?auto=compress&w=400&q=60"
];

export const outfitUrls = [
  "/images/founder.jpg",
  "https://images.pexels.com/photos/9266744/pexels-photo-9266744.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/11775891/pexels-photo-11775891.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/11775887/pexels-photo-11775887.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/30077117/pexels-photo-30077117.jpeg?auto=compress&w=400&q=60",
  "https://images.pexels.com/photos/30077119/pexels-photo-30077119.jpeg?auto=compress&w=400&q=60"
];

export const heroImageUrl = "/images/founder.jpg";
export const founderPhotoUrl = "/images/founder.jpg";

export const products = [
  // Fashion Apparel (Physical)
  { id: 1, name: "AirWear Everyday Abaya", price: "2,850", category: "fashion-apparel", type: "physical", image: fashionUrls[0], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: 'NEW', isNew: true, isBestSeller: false },
  { id: 2, name: "AirWear Campus Abaya", price: "2,850", category: "fashion-apparel", type: "physical", image: fashionUrls[1], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: null, isNew: false, isBestSeller: false },
  { id: 3, name: "AirWear Formal Abaya", price: "3,500", category: "fashion-apparel", type: "physical", image: fashionUrls[2], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: null, isNew: false, isBestSeller: false },
  { id: 4, name: "AirWear Travel Abaya", price: "3,200", category: "fashion-apparel", type: "physical", image: fashionUrls[3], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: null, isNew: false, isBestSeller: false },
  { id: 5, name: "GripWear Premium Abaya", price: "3,800", category: "fashion-apparel", type: "physical", image: fashionUrls[4], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: 'BEST SELLER', isNew: false, isBestSeller: true },

  // Accessories (Physical)
  { id: 10, name: "SoftPin Set (Gold)", price: "450", category: "accessories", type: "physical", image: accessoryUrls[0], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: null, isNew: false, isBestSeller: false },
  { id: 11, name: "SoftPin Set (Silver)", price: "450", category: "accessories", type: "physical", image: accessoryUrls[1], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: null, isNew: false, isBestSeller: false },
  { id: 12, name: "Magnetic Pin Collection", price: "550", category: "accessories", type: "physical", image: accessoryUrls[2], colors: ['#E8D5C4', '#1A1A1A', '#4A5E45'], rating: 4.8, reviews: 24, badge: null, isNew: false, isBestSeller: false },

  // Jewelry (Physical)
  { id: 20, name: "Classic Gold Necklace", price: "1,200", category: "jewelry", type: "physical", image: jewelryUrls[0], colors: ['#FFD700'], rating: 4.9, reviews: 12, badge: 'HOT', isNew: true, isBestSeller: false },
  { id: 21, name: "Minimalist Pearl Bracelet", price: "950", category: "jewelry", type: "physical", image: jewelryUrls[1], colors: ['#FFFFFF'], rating: 4.7, reviews: 8, badge: null, isNew: false, isBestSeller: false },
  { id: 22, name: "Elegance Silver Ring", price: "800", category: "jewelry", type: "physical", image: jewelryUrls[2], colors: ['#C0C0C0'], rating: 4.8, reviews: 15, badge: null, isNew: false, isBestSeller: false },

  // Bags (Physical)
  { id: 30, name: "Everyday Tote Bag", price: "2,450", category: "bags", type: "physical", image: bagUrls[0], colors: ['#8B4513', '#000000'], rating: 4.9, reviews: 30, badge: 'BEST SELLER', isNew: false, isBestSeller: true },
  { id: 31, name: "Compact Leather Shoulder Bag", price: "3,100", category: "bags", type: "physical", image: bagUrls[1], colors: ['#E6E6FA', '#000000'], rating: 4.6, reviews: 18, badge: null, isNew: false, isBestSeller: false },

  // Digital Products (Digital)
  { id: 40, name: "Modest Wardrobe Style Guide", price: "350", category: "digital-products", type: "digital", image: digitalProductUrls[0], rating: 5.0, reviews: 45, badge: 'EBOOK', isNew: true, isBestSeller: false, downloadLink: "https://zgstudio.com/downloads/wardrobe_guide.pdf", fileType: "PDF" },
  { id: 41, name: "Weekly Hijab Style Planner", price: "200", category: "digital-products", type: "digital", image: digitalProductUrls[1], rating: 4.9, reviews: 32, badge: 'DIGITAL', isNew: false, isBestSeller: false, downloadLink: "https://zgstudio.com/downloads/style_planner.xlsx", fileType: "XLSX" },
  { id: 42, name: "Aesthetics Lightroom Presets Pack", price: "600", category: "digital-products", type: "digital", image: digitalProductUrls[2], rating: 4.8, reviews: 29, badge: 'PRESET', isNew: false, isBestSeller: true, downloadLink: "https://zgstudio.com/downloads/lightroom_presets.zip", fileType: "ZIP" },
  { id: 43, name: "ZGStudio Elegant Wallpaper Set", price: "150", category: "digital-products", type: "digital", image: digitalProductUrls[0], rating: 4.7, reviews: 14, badge: 'WALLPAPER', isNew: false, isBestSeller: false, downloadLink: "https://zgstudio.com/downloads/wallpapers.zip", fileType: "ZIP" },

  // Bundles (Physical)
  { id: 14, name: "Campus Bundle (Abaya + Hijab)", price: "3,200", category: "bundles", type: "physical", image: bundleUrls[0], colors: ['#E8D5C4', '#1A1A1A'], rating: 4.8, reviews: 24, badge: 'SAVE 15%', isNew: false, isBestSeller: false },
  { id: 15, name: "Complete Look Bundle (3 piece)", price: "4,200", category: "bundles", type: "physical", image: bundleUrls[1], colors: ['#E8D5C4', '#1A1A1A'], rating: 4.8, reviews: 24, badge: 'SAVE 15%', isNew: false, isBestSeller: false }
];
