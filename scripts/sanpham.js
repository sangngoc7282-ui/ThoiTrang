/*=========================================
SANG ANH FASHION
PRODUCT PAGE
=========================================*/

/*=========================================
PRODUCT DATA
=========================================*/
const products = [

{
    id:1,
    name:"Váy Luxury Black",
    category:"Nữ",
    price:799000,
    badge:"NEW",
    image:"image/z7953767104837_46c404acd72aeec8226a424d02946cfe.jpg"
},

{
    id:2,
    name:"Áo Blazer Premium",
    category:"Nữ",
    price:999000,
    badge:"HOT",
    image:"image/c2e5ede612da82e1cda47d6466f70429.jpg"
},

{
    id:3,
    name:"Đầm Dự Tiệc",
    category:"Nữ",
    price:1199000,
    badge:"SALE",
    image:"image/d5b0c5788f0f5c92aa7fb093750e1ced.jpg"
},

{
    id:4,
    name:"Sơ Mi Linen",
    category:"Nam",
    price:599000,
    badge:"NEW",
    image:"image/1c843b2f79c904976429b3fe1bde62e8.jpg"
},

{
    id:5,
    name:"Chân Váy Luxury",
    category:"Nữ",
    price:699000,
    badge:"HOT",
    image:"image/13b314bf3ed2aae4f4dbb8db046f18e8.jpg"
},

{
    id:6,
    name:"Áo Thun Basic",
    category:"Nam",
    price:399000,
    badge:"SALE",
    image:"image/9c955417f9e2dac5c234bb4081cafa80.jpg"
},

{
    id:7,
    name:"Đầm Công Sở",
    category:"Nữ",
    price:899000,
    badge:"NEW",
    image:"image/68327fbd22eee309e46f019f598034ed.jpg"
},

{
    id:8,
    name:"Quần Tây Premium",
    category:"Nam",
    price:799000,
    badge:"HOT",
    image:"image/2554559d5a354ad06c71c9fb62485151.jpg"
},

{
    id:9,
    name:"Túi Xách Luxury",
    category:"Phụ kiện",
    price:1299000,
    badge:"NEW",
    image:"image/a7104bc3f8de391cc87f19b546da8a60.jpg"
},

{
    id:10,
    name:"Giày Cao Gót",
    category:"Giày",
    price:999000,
    badge:"SALE",
    image:"image/da667730800419f7c73c8eac7e9e1f18.jpg"
},

{
    id:11,
    name:"Giày Fashion",
    category:"Giày",
    price:899000,
    badge:"HOT",
    image:"image/9f1df9eac39591e9513f6a4a3b56c63f.jpg"
},

{
    id:12,
    name:"Kính Thời Trang",
    category:"Phụ kiện",
    price:499000,
    badge:"NEW",
    image:"image/7204bd676475567a760190090eece60a.jpg"
}

];
localStorage.setItem("products",JSON.stringify(products));
/*=========================================
ELEMENT
=========================================*/

const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const favoriteCount = document.getElementById("favorite-count");

const PRODUCTS_PER_PAGE = 8;
let currentPage = 1;

let currentKeyword = "";
let currentCategory = "all";
let currentSort = "default";

/*=========================================
FORMAT PRICE
=========================================*/

function formatPrice(price){
    return price.toLocaleString("vi-VN") + "đ";
}

/*=========================================
LỌC + SẮP XẾP
=========================================*/

function getFilteredProducts(){

    let list = [...products];

    // Tìm kiếm
    if(currentKeyword){

        list = list.filter(product =>
            product.name.toLowerCase().includes(currentKeyword)
        );

    }

    // Danh mục
    if(currentCategory !== "all"){

        list = list.filter(product =>
            product.category === currentCategory
        );

    }

    // Sắp xếp
    switch(currentSort){

        case "low":
            list.sort((a,b)=>a.price-b.price);
            break;

        case "high":
            list.sort((a,b)=>b.price-a.price);
            break;

        case "az":
            list.sort((a,b)=>
                a.name.localeCompare(b.name,"vi")
            );
            break;

        case "new":
            list.sort((a,b)=>b.id-a.id);
            break;

    }

    return list;

}

/*=========================================
RENDER
=========================================*/

function renderProducts(){

    const list = getFilteredProducts();

    const showList = list.slice(0,currentPage * PRODUCTS_PER_PAGE);

    let html = "";

    showList.forEach(product=>{

        html += `
        <div class="product-card">

            <div class="product-image">

                <span class="badge ${product.badge}">
                    ${product.badge}
                </span>

                <button
                    class="favorite-btn"
                    onclick="toggleFavorite(${product.id})">

                    <i class="fa-regular fa-heart"></i>

                </button>

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy">

            </div>

            <div class="product-info">

                <div class="product-category">

                    ${product.category}

                </div>

                <h3 class="product-name">

                    ${product.name}

                </h3>

                <div class="product-price">

                    ${formatPrice(product.price)}

                </div>

                <div class="product-actions">

                    <button
                        class="product-btn"
                        onclick="openDetail(${product.id})">

                        <i class="fa-solid fa-eye"></i>

                        Xem chi tiết

                    </button>

                    <button
                        class="add-cart-btn"
                        onclick="addToCart(${product.id})">

                        <i class="fa-solid fa-cart-plus"></i>

                        Thêm vào giỏ

                    </button>

                </div>

            </div>

        </div>
        `;

    });

    productList.innerHTML = html;

    const loadMoreBtn = document.getElementById("loadMoreBtn");

    if(loadMoreBtn){

        loadMoreBtn.style.display =
            showList.length >= list.length
            ? "none"
            : "inline-block";

    }

}
/*=========================================
LOAD MORE
=========================================*/

const loadMoreBtn = document.getElementById("loadMoreBtn");

if(loadMoreBtn){

    loadMoreBtn.addEventListener("click",()=>{

        currentPage++;

        renderProducts();

    });

}
/*=========================================
TOAST
=========================================*/

let toastTimer = null;

function showToast(message){

    const toast = document.getElementById("toast");

    if(!toast) return;

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(()=>{

        toast.classList.remove("show");

    },2000);

}

/*=========================================
GIỎ HÀNG
=========================================*/

function getCart(){

    return JSON.parse(localStorage.getItem("cart")) || [];

}

function saveCart(cart){

    localStorage.setItem("cart",JSON.stringify(cart));

}

function addToCart(id){

    const product = products.find(p => p.id === id);

    if(!product) return;

    const cart = getCart();

    const item = cart.find(p => p.id === id);

    if(item){

        item.quantity++;

    }else{

        cart.push({

            id:product.id,
            name:product.name,
            price:product.price,
            image:product.image,
            quantity:1,
            size:"Mặc định",
            color:"Mặc định"

        });

    }

    saveCart(cart);

    updateCartCount();

    showToast("🛒 Đã thêm " + product.name);

}

/*=========================================
YÊU THÍCH
=========================================*/

function getFavorites(){

    return JSON.parse(localStorage.getItem("favorites")) || [];

}

function saveFavorites(list){

    localStorage.setItem("favorites",JSON.stringify(list));

}

function toggleFavorite(id){

    const favorites = getFavorites();

    const index = favorites.indexOf(id);

    if(index === -1){

        favorites.push(id);

        showToast("❤️ Đã thêm vào yêu thích");

    }else{

        favorites.splice(index,1);

        showToast("💔 Đã bỏ khỏi yêu thích");

    }

    saveFavorites(favorites);

    updateFavoriteCount();

}

/*=========================================
ĐẾM GIỎ HÀNG
=========================================*/

function updateCartCount(){

    if(!cartCount) return;

    const cart = getCart();

    const total = cart.reduce((sum,item)=>sum + item.quantity,0);

    cartCount.textContent = total;

}

/*=========================================
ĐẾM YÊU THÍCH
=========================================*/

function updateFavoriteCount(){

    if(!favoriteCount) return;

    favoriteCount.textContent = getFavorites().length;

}
/*=========================================
SEARCH
=========================================*/

const searchInput = document.getElementById("searchInput");

if(searchInput){

    let searchTimer;

    searchInput.addEventListener("input",function(){

        clearTimeout(searchTimer);

        searchTimer = setTimeout(()=>{

            currentKeyword = this.value
                .trim()
                .toLowerCase();

            currentPage = 1;

            renderProducts();

        },200);

    });

}

/*=========================================
CATEGORY
=========================================*/

const categoryFilter = document.getElementById("categoryFilter");

if(categoryFilter){

    categoryFilter.addEventListener("change",function(){

        currentCategory = this.value;

        currentPage = 1;

        renderProducts();

    });

}

/*=========================================
SORT
=========================================*/

const sortFilter = document.getElementById("sortFilter");

if(sortFilter){

    sortFilter.addEventListener("change",function(){

        currentSort = this.value;

        currentPage = 1;

        renderProducts();

    });

}

/*=========================================
BACK TO TOP
=========================================*/

const backTop = document.getElementById("backTop");

if(backTop){

    window.addEventListener("scroll",()=>{

        backTop.style.display =
            window.scrollY > 400 ? "block" : "none";

    });

    backTop.addEventListener("click",()=>{

        window.scrollTo({

            top:0,
            behavior:"smooth"

        });

    });

}

/*=========================================
NEWSLETTER
=========================================*/

const newsletter = document.querySelector(".newsletter-form");

if(newsletter){

    newsletter.addEventListener("submit",function(e){

        e.preventDefault();

        showToast("🎉 Đăng ký thành công!");

        this.reset();

    });

}

/*=========================================
LOADING
=========================================*/

window.addEventListener("load",()=>{

    const loading = document.getElementById("loading");

    if(loading){

        loading.style.display = "none";

    }

});

/*=========================================
KHỞI TẠO
=========================================*/

document.addEventListener("DOMContentLoaded",()=>{

    updateCartCount();

    updateFavoriteCount();

    renderProducts();

});
