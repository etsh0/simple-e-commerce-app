const orderContainer = document.querySelector(".orders-content")
const orderTotal = document.querySelector(".orders-total")
const cartIcon = document.querySelector(".header-items-cart span")

addCheckoutCarts()
function addCheckoutCarts() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    orderContainer.innerHTML = ""
    if (cart.length === 0) {
        orderContainer.innerHTML = `<p class="text-center text-gray-500 py-10">No orders added yet </p>`
    }
    else {

        cart.forEach((order) => {
            orderContainer.innerHTML += `
                <div class="order flex justify-between">
                    <div class="order-title">${order.title} <span class="text-[14px]">x</span> <span>${order.quantity}</span> </div>
                    <div class="order-price">${order.price * order.quantity}$</div>
                </div>
            `
        });
    }
    cartIcon.textContent = cart.length
    totalOrders()
}

function totalOrders() {
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const totalPrice = cart.reduce((acc , order) => {
    let finalPrice = (order.price - (order.price * (order.discount / 100))).toFixed(2)
    return acc + (finalPrice * order.quantity)
},0)
orderTotal.textContent = `${(totalPrice).toFixed(2)}$`
}


