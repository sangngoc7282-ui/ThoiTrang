/*=========================================
CHI TIẾT SẢN PHẨM
Luxury Fashion House
=========================================*/

const product = JSON.parse(localStorage.getItem("detailProduct"));

if (!product) {
    alert("Không tìm thấy sản phẩm!");
    window.location.href = "sanpham.html";
}

/*=========================
HIỂN THỊ THÔNG TIN
=========================*/

const img = document.getElementById("product-image");
const nameBox = document.getElementById("product-name");
const priceBox = document.getElementById("product-price");
const categoryBox = document.getElementById("product-category");

if (img) img.src = product.image;
if (nameBox) nameBox.textContent = product.name;
if (priceBox)
    priceBox.textContent =
        product.price.toLocaleString("vi-VN") + "đ";
if (categoryBox)
    categoryBox.textContent = product.category;
/*=========================
SIZE
=========================*/

let selectedSize = "M";

const sizeButtons = document.querySelectorAll(".sizes button");

sizeButtons.forEach(btn => {

    if (btn.textContent === "M") {
        btn.classList.add("active");
    }

    btn.onclick = function () {

        sizeButtons.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

        selectedSize = this.textContent;

    };

});
/*=========================
MÀU
=========================*/

let selectedColor="Đen";

const colorButtons=document.querySelectorAll(".colors span");

colorButtons.forEach(color=>{

    if(color.classList.contains("black")){
        color.classList.add("active");
    }

    color.onclick=function(){

        colorButtons.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

        if(this.classList.contains("black"))
            selectedColor="Đen";

        if(this.classList.contains("white"))
            selectedColor="Trắng";

        if(this.classList.contains("brown"))
            selectedColor="Nâu";

    };

});
/*=========================
SỐ LƯỢNG
=========================*/

const qty = document.getElementById("qty");

document.getElementById("plus").onclick = () => {

    qty.value = Number(qty.value) + 1;

};

document.getElementById("minus").onclick = () => {

    if (Number(qty.value) > 1)
        qty.value = Number(qty.value) - 1;

};

/*=========================
GALLERY
=========================*/

const gallery = document.getElementById("product-image");

if (gallery) {

    gallery.addEventListener("mousemove", function (e) {

        const rect = gallery.getBoundingClientRect();

        const x = ((e.clientX - rect.left) / rect.width) * 100;

        const y = ((e.clientY - rect.top) / rect.height) * 100;

        gallery.style.transformOrigin = x + "% " + y + "%";

    });

    gallery.addEventListener("mouseenter", () => {

        gallery.style.transform = "scale(1.35)";

    });

    gallery.addEventListener("mouseleave", () => {

        gallery.style.transform = "scale(1)";
        gallery.style.transformOrigin = "center";

    });

}
/*=========================================
YÊU THÍCH
=========================================*/

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const favoriteBtn = document.getElementById("favorite");

if (favoriteBtn) {

    favoriteBtn.addEventListener("click", () => {

        const check = favorites.find(item => item.id === product.id);

        if (check) {

            alert("❤️ Sản phẩm đã có trong yêu thích!");

            return;

        }

        favorites.push(product);

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

        favoriteBtn.innerHTML = "❤️ Đã yêu thích";

        alert("Đã thêm vào yêu thích!");

    });

}

/*=========================================
THÊM GIỎ HÀNG
(Chỉ lưu dữ liệu - giohang.html sẽ đọc)
=========================================*/

const addCartBtn = document.getElementById("add-cart");

if(addCartBtn){

    addCartBtn.addEventListener("click",()=>{

        let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

        const index = cart.findIndex(item =>
            item.id === product.id &&
            item.size === selectedSize &&
            item.color === selectedColor
        );

        if(index >= 0){

            cart[index].quantity += Number(qty.value);

        }else{

            cart.push({

                id:product.id,

                name:product.name,

                image:product.image,

                price:product.price,

                category:product.category,

                size:selectedSize,

                color:selectedColor,

                quantity:Number(qty.value)

            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        alert("🛒 Đã thêm vào giỏ hàng");

    });

}

/*=========================================
MUA NGAY
=========================================*/

const buyBtn = document.getElementById("buy-now");

if(buyBtn){

    buyBtn.addEventListener("click",()=>{

        addCartBtn.click();

        window.location.href="giohang.html";

    });

}

/*=========================================
SẢN PHẨM LIÊN QUAN
=========================================*/

const related =
document.getElementById("related-products");

const allProducts =
JSON.parse(localStorage.getItem("products")) || [];

if(related){

    const list = allProducts.filter(item=>

        item.category===product.category &&

        item.id!==product.id

    );

    list.slice(0,4).forEach(item=>{

        related.innerHTML+=`

        <div class="related-card">

            <img src="${item.image}" alt="${item.name}">

            <h3>${item.name}</h3>

            <p>

                ${item.price.toLocaleString("vi-VN")}đ

            </p>

            <button
            class="related-btn"
            onclick="openRelated(${item.id})">

                Xem chi tiết

            </button>

        </div>

        `;

    });

}

/*=========================================
MỞ SẢN PHẨM KHÁC
=========================================*/

function openRelated(id){

    const item = allProducts.find(p=>p.id===id);

    if(!item) return;

    localStorage.setItem(
        "detailProduct",
        JSON.stringify(item)
    );

    location.reload();

}

/*=========================================
KẾT THÚC
=========================================*/

console.log("Luxury Fashion House Detail Ready");