const searchParam = location.search
const id = new URLSearchParams(searchParam).get("id")

const electronicsProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "High-quality over-ear wireless headphones with noise cancellation.",
    price: 149.99,
    rating: 4.7,
    category: "Audio",
    categoryById: 101,
    image: "https://images.unsplash.com/photo-1518444021420-7f1b3c6f0a5b",
    discount: 0,
    tags: ["wireless", "headphones", "audio", "bluetooth"]
  },
  {
    id: 2,
    title: "Smart Watch Series 7",
    description: "Advanced smartwatch with health tracking and 24/7 heart monitoring.",
    price: 399.99,
    rating: 4.8,
    category: "Wearables",
    categoryById: 102,
    image: "https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b",
    discount: 5,
    tags: ["smartwatch", "wearable", "fitness", "health"]
  },
  {
    id: 3,
    title: "4K Ultra HD TV",
    description: "Large 55-inch Smart TV with vibrant colors and HDR support.",
    price: 699.99,
    rating: 3.6,
    category: "TV",
    categoryById: 103,
    image: "https://images.unsplash.com/photo-1587825140708-ec72c6b49c41",
    discount: 15,
    tags: ["tv", "4k", "smart", "entertainment"]
  },
  {
    id: 4,
    title: "Bluetooth Speaker",
    description: "Portable speaker with deep bass and long-lasting battery.",
    price: 79.99,
    rating: 2.5,
    category: "Audio",
    categoryById: 101,
    image: "https://images.unsplash.com/photo-1584270354949-1a0c99fe87f8",
    discount: 0,
    tags: ["speaker", "portable", "audio", "bluetooth"]
  },
  {
    id: 5,
    title: "Gaming Mouse RGB",
    description: "High-precision gaming mouse with customizable RGB lighting.",
    price: 59.99,
    rating: 2,
    category: "Accessories",
    categoryById: 104,
    image: "https://images.unsplash.com/photo-1587202372775-98908b0ce5d9",
    discount: 0,
    tags: ["gaming", "mouse", "rgb", "accessory"]
  },
  {
    id: 6,
    title: "Mechanical Keyboard",
    description: "RGB mechanical keyboard with hot-swappable switches.",
    price: 99.99,
    rating: 4.7,
    category: "Accessories",
    categoryById: 104,
    image: "https://images.unsplash.com/photo-1595225476779-593bfaeb76a2",
    discount: 10,
    tags: ["keyboard", "mechanical", "rgb", "gaming"]
  },
  {
    id: 7,
    title: "Laptop Pro 14",
    description: "High-performance laptop with powerful CPU suitable for work & gaming.",
    price: 1299.99,
    rating: 3.8,
    category: "Computers",
    categoryById: 105,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    discount: 7,
    tags: ["laptop", "computer", "performance", "work"]
  },
  {
    id: 8,
    title: "Portable SSD 1TB",
    description: "Fast 1TB SSD drive with USB-C support for quick data transfer.",
    price: 129.99,
    rating: 4.7,
    category: "Storage",
    categoryById: 106,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
    discount: 0,
    tags: ["ssd", "storage", "portable", "usb-c"]
  },
  {
    id: 9,
    title: "Drone Camera Pro",
    description: "Professional drone with 4K camera and 3-axis stabilization.",
    price: 599.99,
    rating: 4.9,
    category: "Cameras",
    categoryById: 107,
    image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e",
    discount: 13,
    tags: ["drone", "camera", "4k", "flying"]
  },
  {
    id: 10,
    title: "Action Camera 8K",
    description: "Waterproof action camera ideal for sports and adventures.",
    price: 299.99,
    rating: 2.6,
    category: "Cameras",
    categoryById: 107,
    image: "https://images.unsplash.com/photo-1519183071298-a2962eadc83c",
    discount: 0,
    tags: ["action", "camera", "sports", "4k"]
  },
  {
    id: 11,
    title: "Smart Home Hub",
    description: "Control your smart home devices with voice commands.",
    price: 129.99,
    rating: 4.4,
    category: "Smart Home",
    categoryById: 108,
    image: "https://images.unsplash.com/photo-1587573089734-09cbf8c0f12b",
    discount: 6,
    tags: ["smart home", "hub", "iot", "voice control"]
  },
  {
    id: 12,
    title: "VR Headset",
    description: "Immersive VR headset for gaming and 3D experiences.",
    price: 499.99,
    rating: 4.7,
    category: "Gaming",
    categoryById: 109,
    image: "https://images.unsplash.com/photo-1586717791826-8dcdc1f0f3c4",
    discount: 15,
    tags: ["vr", "gaming", "virtual reality", "3d"]
  },
  {
    id: 13,
    title: "Graphics Card RTX",
    description: "High-end graphics card for gaming and 3D rendering.",
    price: 899.99,
    rating: 4.9,
    category: "Computers",
    categoryById: 105,
    image: "https://images.unsplash.com/photo-1587202372738-2e99fc227e73",
    discount: 0,
    tags: ["gpu", "graphics", "gaming", "rtx"]
  },
  {
    id: 14,
    title: "Wireless Charger",
    description: "Fast wireless charging pad compatible with all devices.",
    price: 25.99,
    rating: 4.3,
    category: "Accessories",
    categoryById: 104,
    image: "https://images.unsplash.com/photo-1583225312291-d172f6fdc3f0",
    discount: 20,
    tags: ["charger", "wireless", "accessory", "fast charge"]
  },
  {
    id: 15,
    title: "Smart LED Bulb",
    description: "Color-changing smart bulb controllable from your phone.",
    price: 14.99,
    rating: 4.4,
    category: "Smart Home",
    categoryById: 108,
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
    discount: 0,
    tags: ["smart bulb", "led", "iot", "lighting"]
  },
  {
    id: 16,
    title: "Noise Cancelling Earbuds",
    description: "Compact earbuds with premium active noise cancellation.",
    price: 119.99,
    rating: 4.5,
    category: "Audio",
    categoryById: 101,
    image: "https://images.unsplash.com/photo-1585386959984-a4155223164b",
    discount: 0,
    tags: ["earbuds", "noise cancelling", "audio", "wireless"]
  },
  {
    id: 17,
    title: "Smartphone Max 12",
    description: "Flagship smartphone with ultra-fast performance and top camera.",
    price: 999.99,
    rating: 4.8,
    category: "Mobiles",
    categoryById: 110,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
    discount: 5,
    tags: ["smartphone", "mobile", "camera", "flagship"]
  },
  {
    id: 18,
    title: "Tablet Pro 11",
    description: "Lightweight tablet with large display and fast processor.",
    price: 699.99,
    rating: 4.7,
    category: "Mobiles",
    categoryById: 110,
    image: "https://images.unsplash.com/photo-1587825206773-4c84a6572c8f",
    discount: 7,
    tags: ["tablet", "mobile", "screen", "performance"]
  },
  {
    id: 19,
    title: "Smart Security Camera",
    description: "Wireless indoor security cam with motion detection and night vision.",
    price: 89.99,
    rating: 4.5,
    category: "Smart Home",
    categoryById: 108,
    image: "https://images.unsplash.com/photo-1583324113626-70df0f4deaab",
    discount: 12,
    tags: ["security", "camera", "smart", "home"]
  },
  {
    id: 20,
    title: "Portable Power Bank 20,000mAh",
    description: "High-capacity power bank with fast charging & dual USB ports.",
    price: 39.99,
    rating: 4.6,
    category: "Accessories",
    categoryById: 104,
    image: "https://images.unsplash.com/photo-1588581935603-838285f06baf",
    discount: 0,
    tags: ["power bank", "battery", "portable", "charging"]
  }
];

const findProduct = electronicsProducts.find(product => product.id == id)

document.body.innerHTML = `<h1>${findProduct.title}</h1>`