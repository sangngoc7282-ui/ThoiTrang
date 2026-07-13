/*=========================================
SANG ANH FASHION
THANH TOÁN
=========================================*/

const SHIPPING = 30000;

// ===============================
// LẤY GIỎ HÀNG
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ===============================
// DOM
// ===============================

const orderList = document.getElementById("orderList");
const subtotal = document.getElementById("subtotal");
const totalPrice = document.getElementById("totalPrice");

const qrBox = document.getElementById("qrBox");

const payBtn = document.getElementById("payBtn");

const popup = document.getElementById("successPopup");

const homeBtn = document.getElementById("homeBtn");

const transferCode = document.getElementById("transferCode");

// ===============================
// FORMAT TIỀN
// ===============================

function formatPrice(price){

    return Number(price).toLocaleString("vi-VN") + "đ";

}

// ===============================
// MÃ ĐƠN HÀNG
// ===============================

transferCode.textContent =
"DH" + Math.floor(10000 + Math.random()*90000);

// ===============================
// HIỂN THỊ GIỎ HÀNG
// ===============================

function renderOrder(){

    orderList.innerHTML = "";

    if(cart.length === 0){

        orderList.innerHTML = `
            <p style="text-align:center;color:#777">
                Giỏ hàng đang trống
            </p>
        `;

        subtotal.textContent = "0đ";
        totalPrice.textContent = formatPrice(SHIPPING);

        payBtn.disabled = true;
        payBtn.style.opacity = ".5";

        return;
    }

    let sum = 0;

    cart.forEach(item=>{

        const qty = item.quantity || 1;

        sum += Number(item.price) * qty;

        orderList.innerHTML += `
            <div class="order-item">

                <img src="${item.image}" alt="${item.name}">

                <div class="order-info">

                    <h4>${item.name}</h4>

                    <p>Số lượng: ${qty}</p>

                    <strong>${formatPrice(item.price * qty)}</strong>

                </div>

            </div>
        `;

    });

    subtotal.textContent = formatPrice(sum);

    totalPrice.textContent =
    formatPrice(sum + SHIPPING);

}

renderOrder();

// ===============================
// QR / COD
// ===============================

document
.querySelectorAll("input[name='payment']")
.forEach(radio=>{

    radio.addEventListener("change",()=>{

        if(radio.value==="qr" && radio.checked){

            qrBox.style.display="block";

        }else if(radio.value==="cod" && radio.checked){

            qrBox.style.display="none";

        }

    });

});

// ===============================
// THANH TOÁN
// ===============================

payBtn.addEventListener("click",()=>{

    if(cart.length===0){

        alert("Giỏ hàng đang trống!");

        return;

    }

    const fullname =
    document.getElementById("fullname").value.trim();

    const phone =
    document.getElementById("phone").value.trim();

    const address =
    document.getElementById("address").value.trim();

    if(fullname===""){

        alert("Vui lòng nhập họ tên.");

        return;

    }

    if(phone===""){

        alert("Vui lòng nhập số điện thoại.");

        return;

    }

    if(address===""){

        alert("Vui lòng nhập địa chỉ.");

        return;

    }

    popup.style.display="flex";

    // XÓA GIỎ HÀNG

    localStorage.removeItem("cart");

});

// ===============================
// VỀ TRANG CHỦ
// ===============================

homeBtn.addEventListener("click",()=>{

    window.location.href="index.html";

});

// ===============================
// TỰ CHUYỂN SAU 3 GIÂY
// ===============================

const observer = new MutationObserver(()=>{

    if(popup.style.display==="flex"){

        setTimeout(()=>{

            window.location.href="index.html";

        },3000);

    }

});

observer.observe(popup,{
    attributes:true,
    attributeFilter:["style"]
});