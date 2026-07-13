// JavaScript Document
/*=========================================
GIỎ HÀNG
Luxury Fashion House
=========================================*/

let cart = JSON.parse(localStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const emptyCart = document.getElementById("empty-cart");

const totalItems = document.getElementById("total-items");
const subTotal = document.getElementById("sub-total");
const grandTotal = document.getElementById("grand-total");

function saveCart(){

    localStorage.setItem("cart",JSON.stringify(cart));

}

function money(price){

    return price.toLocaleString("vi-VN")+"đ";

}
function renderCart(){

    cartItems.innerHTML = "";

    if(cart.length === 0){

        emptyCart.style.display = "block";

        totalItems.innerText = "0";

        subTotal.innerText = "0đ";

        grandTotal.innerText = "0đ";

        return;

    }

    emptyCart.style.display = "none";

    let total = 0;

    let quantity = 0;

    cart.forEach((item,index)=>{

        const price = Number(item.price) || 0;

        const qty = Number(item.quantity) || 1;

        total += price * qty;

        quantity += qty;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${item.image}" alt="${item.name}">

            <div class="item-info">

                <h3>${item.name}</h3>

                <p>Size: ${item.size || "Chưa chọn"}</p>

                <p>Màu: ${item.color || "Chưa chọn"}</p>

                <div class="item-price">

                    ${money(price)}

                </div>

                <div class="quantity">

                    <button onclick="decrease(${index})">-</button>

                    <span>${qty}</span>

                    <button onclick="increase(${index})">+</button>

                </div>

            </div>

            <button
                class="remove-btn"
                onclick="removeItem(${index})">

                Xóa

            </button>

        </div>

        `;

    });

    totalItems.innerText = quantity;

    subTotal.innerText = money(total);

    grandTotal.innerText = money(total);

}
/*=========================================
TĂNG SỐ LƯỢNG
=========================================*/

function increase(index){

    cart[index].quantity++;

    saveCart();

    renderCart();

}

/*=========================================
GIẢM SỐ LƯỢNG
=========================================*/

function decrease(index){

    if(cart[index].quantity>1){

        cart[index].quantity--;

    }else{

        if(confirm("Bạn có muốn xóa sản phẩm này khỏi giỏ hàng?")){

            cart.splice(index,1);

        }

    }

    saveCart();

    renderCart();

}

/*=========================================
XÓA SẢN PHẨM
=========================================*/

function removeItem(index){

    if(confirm("Xóa sản phẩm khỏi giỏ hàng?")){

        cart.splice(index,1);

        saveCart();

        renderCart();

    }

}

/*=========================================
THANH TOÁN
=========================================*/

const checkoutBtn=document.getElementById("checkout-btn");

if(checkoutBtn){

    checkoutBtn.onclick=function(){

        if(cart.length===0){

            alert("Giỏ hàng đang trống!");

            return;

        }

        window.location.href="thanhtoan.html";

    };

}

/*=========================================
KHỞI TẠO
=========================================*/

renderCart();