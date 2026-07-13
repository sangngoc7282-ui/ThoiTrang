/*=========================================
SANG ANH FASHION
KHUYEN MAI
=========================================*/

function addPromoCart(name, price, image) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const item = cart.find(p => p.name === name);

    if (item) {

        item.quantity++;

    } else {

        cart.push({

            id: Date.now(),

            name: name,

            price: price,

            image: image,

            quantity: 1,

            size: "Mặc định",

            color: "Mặc định"

        });

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    if (typeof updateCartCount === "function") {
        updateCartCount();
    }

    showSuccess();

}

function showSuccess() {

    const toast = document.createElement("div");

    toast.innerHTML = "🛒 Đã thêm vào giỏ hàng";

    toast.style.position = "fixed";
    toast.style.top = "25px";
    toast.style.right = "25px";
    toast.style.background = "#111";
    toast.style.color = "#fff";
    toast.style.padding = "14px 24px";
    toast.style.borderRadius = "8px";
    toast.style.zIndex = "9999";
    toast.style.fontSize = "15px";
    toast.style.boxShadow = "0 10px 25px rgba(0,0,0,.25)";

    document.body.appendChild(toast);

    setTimeout(() => {

        toast.style.opacity = "0";
        toast.style.transition = ".3s";

    }, 1500);

    setTimeout(() => {

        toast.remove();

    }, 1800);

}

document.addEventListener("DOMContentLoaded", () => {

    if (typeof updateCartCount === "function") {
        updateCartCount();
    }

});