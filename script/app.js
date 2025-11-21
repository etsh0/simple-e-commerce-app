const electronicsProducts = [
  {
    id: 1,
    title: "Wireless Headphones",
    description: "High-quality over-ear wireless headphones with noise cancellation.",
    price: 149.99,
    rating: 4.7,
    category: "Audio",
    categoryById: 101,
    image: "https://img.freepik.com/free-photo/headphones-displayed-against-dark-background_157027-4466.jpg?t=st=1763693781~exp=1763697381~hmac=6d83136e64e53dd47ee101cf42a3e97bade93686b99bdf8b8d096bf252baa22b&w=1480",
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
    image: "https://img.freepik.com/free-psd/smartwatch-with-yellow-strap-displaying-time-health-metrics_23-2151977330.jpg?t=st=1763694055~exp=1763697655~hmac=38744a992b96da17ad83be4cdc669c56cdf25f0739d9f7e8344d263a9008b5c2&w=1480",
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
    image: "https://img.freepik.com/free-psd/modern-tv-screen-isolated_23-2151430324.jpg?t=st=1763694129~exp=1763697729~hmac=777af4bba8552a5a82b9fdb3d670d5b9647e859a872a697e0b837927f2f1ae33&w=1480",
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
    image: "https://img.freepik.com/premium-photo/lviv-ukraine-september-8-2023-jbl-flip-6-black-portable-bluetooth-speaker-water-river-bank_713163-6449.jpg?w=1480",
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
    image: "https://img.freepik.com/premium-photo/highquality-black-gaming-mouse-positioned-elegantly-soft-lavender-background_1354831-4898.jpg?w=1480",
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
    image: "https://img.freepik.com/free-photo/blue-keyboard-with-bright-lights_23-2149680218.jpg?t=st=1763694331~exp=1763697931~hmac=39d26152bea936ab01aa0250de624d140398e0506091b393007342547d619405&w=1480",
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
    image: "https://img.freepik.com/premium-photo/action-camera-log-forest_137416-1391.jpg?w=1480",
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
    image: "https://img.freepik.com/free-photo/rendering-smart-home-device_23-2151039361.jpg?t=st=1763694498~exp=1763698098~hmac=520ebe16635c05ce9534a2774a935286a735c4a9a3df6dd7cfa8403ad6e92b0b&w=1480",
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
    image: "https://img.freepik.com/free-photo/vr-glasses-gaming_23-2151138417.jpg?t=st=1763694561~exp=1763698161~hmac=a4adc05368675a09864635563632592339ebb545c5329651441a85e38e2d0473&w=1480",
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
    image: "https://img.freepik.com/free-psd/technology-youtube-cover-template-design_23-2149544385.jpg?t=st=1763695123~exp=1763698723~hmac=f492838b20005bfac5eb687d94cc84e17e67af7b58f1493784dcb8ebb6491adb&w=1480",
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
    image: "https://img.freepik.com/premium-photo/wireless-charger-sleek-surface-with-sunlight-casting-shadows-modern-setup_906809-31785.jpg?w=1480",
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
    image: "https://img.freepik.com/free-vector/smart-led-lightbulb_1284-14399.jpg?t=st=1763695024~exp=1763698624~hmac=cf1721d585676af226ba495941e4e85ee6ca7c9f17c2065f9a73eb497c25cd52&w=1480",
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
    image: "https://img.freepik.com/premium-photo/high-angle-view-toy-table_1048944-30699196.jpg?w=1480",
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
    image: "https://img.freepik.com/premium-vector/realistic-tablet-pc-vector-illustration-trendy-thin-frame-design-with-front-back-side-view_174496-642.jpg?w=1480",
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
    image: "https://img.freepik.com/free-photo/view-round-modern-webcam-with-copy-space_23-2150808003.jpg?t=st=1763695323~exp=1763698923~hmac=67f6ca6b64a7ea4ae6eedb53e8b19a1ba9d60d62d31c574c76abb8d716b2b3f3&w=1480",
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
    image: "https://img.freepik.com/premium-photo/slim-portable-power-bank-with-solar-charging-capab_1022456-314545.jpg?w=1480",
    discount: 0,
    tags: ["power bank", "battery", "portable", "charging"]
  }
];

const shopContainer = document.querySelector('.shop-container-items')
const shopCategories = document.querySelector('.shop-categories-tabs')
const productPopup = document.querySelector('.product-popup')
const searchInput = document.querySelector('.shop-header-search input')
const searchProductContainer = document.querySelector('.shop-header-search-container')
const cartCount = document.querySelector(".header-items-cart span")
const cartPopupContainer = document.querySelector('.cart-item-content')
const cartPopupIcon = document.querySelector(".header-items-cart");
const wishlistPopupIcon = document.querySelector('.header-items-wishlist')
const wishlistCount = document.querySelector(".header-items-wishlist span")
const wishlistPopupContainer = document.querySelector(".wishlist-item-content")
const total = document.querySelector(".total");


// render product function
function renderProduct(product) {
    
        // handel rating and stars
        let ratingHTml = ""
        let remainingStarts = 5;

        // handel compeleted star
        // rating = 4.5 , floored = 4
        // rating = 4 , floored = 4
        for(let i = 0 ; i < Math.floor(product.rating) ; i++) {
            ratingHTml += `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="icon icon-tabler icons-tabler-filled icon-tabler-star"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /></svg>`
            remainingStarts--;
        }
        // handel half star
        if (product.rating != Math.floor(product.rating)) {
            ratingHTml += `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="icon icon-tabler icons-tabler-filled icon-tabler-star-half"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 1a.993 .993 0 0 1 .823 .443l.067 .116l2.852 5.781l6.38 .925c.741 .108 1.08 .94 .703 1.526l-.07 .095l-.078 .086l-4.624 4.499l1.09 6.355a1.001 1.001 0 0 1 -1.249 1.135l-.101 -.035l-.101 -.046l-5.693 -3l-5.706 3c-.105 .055 -.212 .09 -.32 .106l-.106 .01a1.003 1.003 0 0 1 -1.038 -1.06l.013 -.11l1.09 -6.355l-4.623 -4.5a1.001 1.001 0 0 1 .328 -1.647l.113 -.036l.114 -.023l6.379 -.925l2.853 -5.78a.968 .968 0 0 1 .904 -.56zm0 3.274v12.476a1 1 0 0 1 .239 .029l.115 .036l.112 .05l4.363 2.299l-.836 -4.873a1 1 0 0 1 .136 -.696l.07 -.099l.082 -.09l3.546 -3.453l-4.891 -.708a1 1 0 0 1 -.62 -.344l-.073 -.097l-.06 -.106l-2.183 -4.424z" /></svg>`
            remainingStarts--;
        }

        // handel empty star
        for (let i = 0 ; i < remainingStarts ; i++) {
            ratingHTml += `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-star"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873z" /></svg>`
        }

        // handel price after discount
        let finalPrice = (product.price - (product.price * (product.discount / 100))).toFixed(2)
        const isInWishlist = getLocalStorage("wishlist").some(item => item.id === product.id);
        const heartClass = isInWishlist ? "text-red-500" : "";
        return `
                <div class="shop-card bg-white rounded-xl cursor-pointer overflow-hidden group">
                    <div class="card-image w-full h-[200px] relative">
                        <div class="card-image-icons absolute top-1/2 -translate-y-1/2 -right-10 cursor-pointer flex flex-col gap-2 group-hover:right-4 duration-300">
                            <div onclick = "showPopup(${product.id})" class="shop-card-overlay-icon w-8 h-8 bg-red-500 rounded-full cursor-pointer flex items-center justify-center bg-white" onclick="showPopup(${product.id})"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-eye"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /></svg></div>
                            <div class="shop-card-overlay-icon w-8 h-8 bg-red-500 rounded-full cursor-pointer flex items-center justify-center bg-white"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-shopping-cart"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 19m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" /><path d="M17 17h-11v-14h-2" /><path d="M6 5l14 1l-1 7h-13" /></svg></div>
                        </div>
                        <img class="w-full h-full object-cover rounded-t-xl" src="${product.image}" alt="">
                        ${product.discount ? `<div class="product-discount absolute top-[0.75rem] right-[0.75rem] bg-red-800 text-white py-[0.2rem] px-[0.2rem] rounded-[4px] text-[14px] font-bold">-${product.discount}%</div>` : ""}
                    </div>
                    <div class="product-info p-[1.25rem]">
                        <div class="product-category text-red-600 font-normal text-[0.8rem] uppercase tracking-wide mb-[0.5rem]">${product.category}</div>
                        <a href="/style/product.html?id=${product.id}" class="text-2xl capitalize font-bold text-[#1e293b] overflow-hidden leading-[1.4]">${product.title}</a>
                        <p class="product-description text-[#64748b] text-[0.9rem] leading-[1.5] mb-[1rem] mt-[10px] overflow-hidden ">${product.description}</p>
                        <div class="product-rating flex items-center gap-[0.5rem] mb-[1rem]">
                            <div class="stars flex gap-1 text-[#fbbf24]">
                                ${ratingHTml}
                            </div>
                            <span class="rating-text text-[#64748b] text-[0.9rem]">(${product.rating})</span>
                        </div>
                        <div class="product-price flex items-center gap-2 mb-[1rem]">
                            <span class="current-price text-[1.25rem] font-bold text-[#1e293b]">$${finalPrice}</span>
                            <span class="original-price text-[1rem] text-[#94a3b8] line-through">${product.discount ? `$${product.price}` : ""}</span>
                        </div>
                        <div class="product-actions flex gap-2">
                            <button onclick="addToCart(${product.id})" class="add-to-cart flex-1 bg-red-500 text-white border-0 p-[0.75rem] rounded-[8px] cursor-pointer font-bold">Add to Cart</button>
                            <button onclick="addToWishlist(${product.id} , this)" class="${heartClass} wishlist-btn bg-[#f1f5f9] border-0 p-[0.75rem] rounded-[8px] text-black/50 cursor-pointer ">
                              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" class="icon icon-tabler icons-tabler-filled icon-tabler-heart"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M6.979 3.074a6 6 0 0 1 4.988 1.425l.037 .033l.034 -.03a6 6 0 0 1 4.733 -1.44l.246 .036a6 6 0 0 1 3.364 10.008l-.18 .185l-.048 .041l-7.45 7.379a1 1 0 0 1 -1.313 .082l-.094 -.082l-7.493 -7.422a6 6 0 0 1 3.176 -10.215z" /></svg>                            
                            </button>
                        </div>
                    </div>                        
                </div>
        `
}
// render popup product 
function renderPopup(product) {
    return `
                <div class="product-popup-close w-12 h-12 rounded-full flex items-center justify-center bg-white absolute top-4 right-4 cursor-pointer" onclick="closePopup()"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-x"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M18 6l-12 12" /><path d="M6 6l12 12" /></svg></div>
                <div class="product-popup-container min-w-[300px] min-h-[300px] bg-white rounded-3xl p-8 flex gap-8">
                    <div class="product-image w-[30vw] h-[40vh] rounded-3xl overflow-hidden"><img class="w-full h-full object-cover rounded-t-xl" src="${product.image}" alt=""></div>
                    <div class="product-image-content max-w-[500px] pt-8">
                        <h2 class="text-2xl mb-2">${product.title}</h2>
                        <p class="text-black/50">${product.description}</p>
                    </div> 
                </div>
    `
}
// render category to filtered it
function getAllCategories() {
    const getCategory = electronicsProducts.map((product) => product.category)
    const uniqueCategory = [...new Set(getCategory)] 
    const categories = uniqueCategory.map((category) => ({
        label:category,
        value:category
    }))
    const allCategories = [{label:"All",value:"All"} , ...categories]

    allCategories.forEach((category) => {
        shopCategories.innerHTML += `<option value="${category.value}">${category.label}</option>` 
    })
}
getAllCategories()

// filter function
function showProducts(category = "all") {
    shopContainer.innerHTML = ""
    const filtered = category.toLowerCase() == "all" ? electronicsProducts : electronicsProducts.filter((product) => product.category.toLocaleLowerCase() == category.toLocaleLowerCase())
    shopContainer.innerHTML = filtered.map(renderProduct).join("")
}
showProducts()

shopCategories.addEventListener("change" , (e) => {
    showProducts(e.target.value)
})

// show popup product function 
function showPopup(productId) {
    productPopup.innerHTML += ""
    const filterProductPopup = electronicsProducts.filter(product => product.id == productId)
    productPopup.innerHTML = filterProductPopup.map(renderPopup).join("")
    productPopup.classList.add("showPopup")
}
function closePopup() {
    productPopup.classList.remove("showPopup")
}

// search function
function searchProduct(val) { 
    searchProductContainer.innerHTML = ""
    if (val) {
        searchProductContainer.classList.add("show")
    }
    else {
        searchProductContainer.classList.remove("show")
    }

    const searchProduct = electronicsProducts.filter((product) => product.title.toLocaleLowerCase().includes(val.toLocaleLowerCase()))
    searchProductContainer.innerHTML = searchProduct.map((product) => `<div class="item-search not-last:border-b border-black/10 p-4 flex items-center font-[500] uppercase">
            <a href="/style/product.html?id=${product.id}" class="block w-full">${product.title}</a>
            </div>`,
        )
        .join("");
}

searchInput.addEventListener("input" , (e) => {
    searchProduct(e.target.value)
})
 
// cart logic 

function getLocalStorage(key) {
    const cart = localStorage.getItem(key)
    const store = cart ? JSON.parse(cart) : []
    return store
}

function saveLocalStorage(key,val) {
    localStorage.setItem(key, JSON.stringify(val))
}

function addToCart(productId) {
    const product = electronicsProducts.find((product) => product.id == productId)
    if(!product) return
    const cart = getLocalStorage("cart") || []

    const existingProduct = cart.find((item) => item.id == productId)

    if (existingProduct) {
        existingProduct.quantity += 1 ;
        Toastify({
          text: "Product added to cart",
          duration: 3000,
          destination: "https://github.com/apvarun/toastify-js",
          newWindow: true,
          close: true,
          gravity: "top", // `top` or `bottom`
          position: "left", // `left`, `center` or `right`
          stopOnFocus: true, // Prevents dismissing of toast on hover
          style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
          },
          onClick: function () {}, // Callback after click
        }).showToast();
      } 
    else {
        cart.push({...product, quantity:1})
        Toastify({
          text: "Product added to cart",
          duration: 3000,
          destination: "https://github.com/apvarun/toastify-js",
          newWindow: true,
          close: true,
          gravity: "top", // `top` or `bottom`
          position: "left", // `left`, `center` or `right`
          stopOnFocus: true, // Prevents dismissing of toast on hover
          style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
          },
          onClick: function () {}, // Callback after click
        }).showToast();
    }

    saveLocalStorage("cart" , cart)
    updateCard()
    updateCartPopup()
    totalCards()  
}


updateCartPopup()

function updateCartPopup() {
    const cart = getLocalStorage("cart") || [];
    if(cart.length === 0) {
        cartPopupContainer.innerHTML = `<p class="text-center text-gray-500 py-10">No products added in cart</p>`;
    } else {
        cartPopupContainer.innerHTML = cart.map(renderCartPopup).join("");
    }
}


updateCard()
totalCards()

function updateCard() {
    const count = getLocalStorage("cart")
    cartCount.textContent = count.length
}

function renderCartPopup(item) {
    let finalPrice = (item.price - (item.price * (item.discount / 100))).toFixed(2)
    return `<div class="item flex gap-4 not-last:border-b border-black/10 pb-4 mb-4">
                <div class="item-image w-[100px] h-[100px] rounded-2xl overflow-hidden">
                    <img class="w-full h-full object-cover rounded-t-xl" src="${item.image}" alt="">
                </div>
                <div class="item-details">
                    <h2>${item.title}</h2>
                    <div class="flex justify-between">
                        <span>Q: ${item.quantity}</span>
                        <span> ${finalPrice * item.quantity}$</span>
                    </div>
                    <button onclick="deleteCard(${item.id})" class="mt-4 bg-red-500 py-1 px-2 text-white rounded cursor-pointer">Delete</button>
                </div>
            </div>
            `;    
}

function totalCards() {
const cart = getLocalStorage("cart") || []
const totalPrice = cart.reduce((acc , product) => {
    let finalPrice = (product.price - (product.price * (product.discount / 100))).toFixed(2)
    return acc + (finalPrice * product.quantity)
},0)
total.textContent = `${(totalPrice).toFixed(2)}$`
}

function deleteCard(productId) {
    let cart = getLocalStorage("cart") || [];
    cart = cart.filter(item => item.id !== productId) 
    saveLocalStorage("cart", cart)
    updateCartPopup()
    totalCards();
    updateCard()
}

cartPopupIcon.addEventListener("click", () => {
    document.querySelector(".cart_popup").classList.add("showPopupCart");
})
document.querySelector(".close-cart").addEventListener("click", () => {
    document.querySelector(".cart_popup").classList.remove("showPopupCart");
});



// wishlist logic 

wishlistPopupIcon.addEventListener("click" , () => {
  document.querySelector(".wishlist_popup").classList.add("showPopupWishlist");
})
document.querySelector(".close-wishlist").addEventListener("click", () => {
    document.querySelector(".wishlist_popup").classList.remove("showPopupWishlist");
});


function addToWishlist(itemId , heartEle) {
    const product = electronicsProducts.find((product) => product.id == itemId)
    if(!product) return
    const wishlist = getLocalStorage("wishlist") || []

    const existingIndex = wishlist.findIndex(item => item.id == itemId);

    if (existingIndex !== -1) {
        wishlist.splice(existingIndex, 1);
        heartEle.classList.remove("text-red-500");
        Toastify({
          text: "Product removed from wishlist",
          duration: 3000,
          destination: "https://github.com/apvarun/toastify-js",
          newWindow: true,
          close: true,
          gravity: "top", // `top` or `bottom`
          position: "left", // `left`, `center` or `right`
          stopOnFocus: true, // Prevents dismissing of toast on hover
          style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
          },
          onClick: function () {}, // Callback after click
        }).showToast();
      } 
    else {
        wishlist.push(product);
        heartEle.classList.add("text-red-500");
        Toastify({
          text: "Product added to wishlist",
          duration: 3000,
          destination: "https://github.com/apvarun/toastify-js",
          newWindow: true,
          close: true,
          gravity: "top", // `top` or `bottom`
          position: "left", // `left`, `center` or `right`
          stopOnFocus: true, // Prevents dismissing of toast on hover
          style: {
            background: "linear-gradient(to right, #00b09b, #96c93d)",
          },
          onClick: function () {}, // Callback after click
        }).showToast();
    }

    saveLocalStorage("wishlist" , wishlist) 
    updateWishlistCount()
    updateWishlistPopup()
}

  updateWishlistCount()
  updateWishlistPopup()

function updateWishlistCount() {
    const wishlist = getLocalStorage("wishlist") || [];
    wishlistCount.textContent = wishlist.length;
}

function updateWishlistPopup() {
    const wishlist = getLocalStorage("wishlist") || [];
    if(wishlist.length === 0) {
        wishlistPopupContainer.innerHTML = `<p class="text-center text-gray-500 py-10">No products added in wishlist</p>`;
    } else {
        wishlistPopupContainer.innerHTML = wishlist.map(item => renderWishlistItem(item)).join("");
    }
}


function renderWishlistItem(item) {
    let finalPrice = (item.price - (item.price * (item.discount / 100))).toFixed(2)
    return `
        <div class="item flex gap-4 not-last:border-b border-black/10 pb-4 mb-4">
            <div class="item-image w-[100px] h-[100px] rounded-2xl overflow-hidden">
                <img class="w-full h-full object-cover rounded-t-xl" src="${item.image}"" alt="">
            </div>
            <div class="item-details">
                <h2>${item.title}</h2>
                <div class="flex justify-between">
                    <span>Price:</span>
                    <span> ${finalPrice}$</span>
                </div>
            </div>
        </div>
    `;
}