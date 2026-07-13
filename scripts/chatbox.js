// JavaScript Document
/*=========================================
SANG ANH FASHION
CHATBOX CONTROL
=========================================*/


const chatToggle = document.getElementById("chat-toggle");
const chatBox = document.getElementById("chat-box");
const closeChat = document.getElementById("close-chat");

const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatBody = document.getElementById("chat-body");


// MỞ CHAT

chatToggle.addEventListener("click",()=>{

    chatBox.style.display = "flex";

    userInput.focus();

});


// ĐÓNG CHAT

closeChat.addEventListener("click",()=>{

    chatBox.style.display = "none";

});



// THÊM TIN NHẮN NGƯỜI DÙNG

function addUserMessage(message){

    const div = document.createElement("div");

    div.className = "user-message";

    div.textContent = message;

    chatBody.appendChild(div);

    scrollChat();

}



// THÊM TIN NHẮN BOT

function addBotMessage(message){

    const div = document.createElement("div");

    div.className = "bot-message";

    div.innerHTML = message;

    chatBody.appendChild(div);

    scrollChat();

}



// HIỆU ỨNG CUỘN

function scrollChat(){

    chatBody.scrollTop = chatBody.scrollHeight;

}



// HIỆU ỨNG BOT ĐANG GÕ

function botTyping(){


    const typing = document.createElement("div");

    typing.className="bot-message";

    typing.id="typing";

    typing.innerHTML=
    `
    <span>
    🤖 Đang trả lời...
    </span>
    `;


    chatBody.appendChild(typing);

    scrollChat();


}



// XÓA ĐANG GÕ

function removeTyping(){

    const typing=document.getElementById("typing");

    if(typing){

        typing.remove();

    }

}



// GỬI CHAT

function sendMessage(){

    const text=userInput.value.trim();


    if(text==="") return;



    addUserMessage(text);


    userInput.value="";



    botTyping();



    setTimeout(()=>{


        removeTyping();


        let reply = getBotReply(text);


        addBotMessage(reply);



    },800);



}



// NÚT GỬI

sendBtn.addEventListener("click",sendMessage);



// ENTER ĐỂ GỬI

userInput.addEventListener("keydown",(e)=>{


    if(e.key==="Enter"){

        sendMessage();

    }


});



// LƯU LỊCH SỬ CHAT

function saveChat(){

    localStorage.setItem(
        "chatHistory",
        chatBody.innerHTML
    );

}



// TẢI LẠI CHAT

function loadChat(){


    const history =
    localStorage.getItem("chatHistory");


    if(history){

        chatBody.innerHTML=history;

    }


}



loadChat();
/*=========================================
SANG ANH FASHION
CHATBOT AI REPLY
=========================================*/


function getBotReply(message){


    let text = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"");



    // CHÀO HỎI

    if(
        text.includes("xin chao") ||
        text.includes("hello") ||
        text.includes("hi") ||
        text.includes("chao")
    ){

        return `
        Xin chào 👋<br><br>

        Chào mừng bạn đến với
        <b>Sang Anh Fashion</b> ❤️<br><br>

        Mình có thể hỗ trợ bạn:
        <br>
        • Tìm sản phẩm
        <br>
        • Tư vấn thời trang
        <br>
        • Khuyến mãi
        <br>
        • Giỏ hàng
        <br>
        • Thanh toán
        `;

    }



    // SẢN PHẨM

    if(
        text.includes("san pham") ||
        text.includes("co gi") ||
        text.includes("ban gi")
    ){

        return `
        Sang Anh Fashion hiện có nhiều sản phẩm:
        <br><br>

        👗 Váy Luxury
        <br>
        👔 Áo thời trang
        <br>
        👖 Quần cao cấp
        <br>
        👠 Giày
        <br>
        👜 Phụ kiện
        <br><br>

        Bạn có thể xem tại mục
        <b>Sản phẩm</b> nhé.
        `;

    }




    // VÁY

    if(
        text.includes("vay") ||
        text.includes("dam")
    ){

        return `
        Bên mình có nhiều mẫu váy:
        <br><br>

        ✨ Váy Luxury Black
        <br>
        ✨ Đầm dự tiệc
        <br>
        ✨ Đầm công sở
        <br><br>

        Bạn thích phong cách:
        <br>
        • Sang trọng
        <br>
        • Công sở
        <br>
        • Dự tiệc
        <br>
        Mình có thể tư vấn thêm.
        `;

    }





    // KHUYẾN MÃI

    if(
        text.includes("khuyen mai") ||
        text.includes("sale") ||
        text.includes("giam gia") ||
        text.includes("flash")
    ){

        return `
        🎁 Hiện tại Sang Anh Fashion có chương trình
        <b>Flash Sale</b> với nhiều sản phẩm giảm giá hấp dẫn.
        <br><br>

        Bạn hãy vào mục
        <b>Khuyến mãi</b>
        để xem sản phẩm đang giảm giá nhé.
        `;

    }




    // GIỎ HÀNG

    if(
        text.includes("gio hang") ||
        text.includes("them") ||
        text.includes("mua")
    ){

        return `
        🛒 Bạn có thể thêm sản phẩm vào giỏ hàng
        bằng nút <b>"Thêm vào giỏ"</b>.
        <br><br>

        Sau đó vào biểu tượng giỏ hàng
        để kiểm tra sản phẩm.
        `;

    }





    // THANH TOÁN

    if(
        text.includes("thanh toan") ||
        text.includes("qr") ||
        text.includes("tra tien")
    ){

        return `
        💳 Sang Anh Fashion hỗ trợ:
        <br><br>

        ✔ Thanh toán QR
        <br>
        ✔ Xác nhận đơn hàng
        <br>
        ✔ Kiểm tra thông tin trước khi mua
        `;

    }





    // GIAO HÀNG

    if(
        text.includes("giao hang") ||
        text.includes("ship") ||
        text.includes("van chuyen")
    ){

        return `
        🚚 Thời gian giao hàng dự kiến:
        <br><br>

        • Nội thành: 1-3 ngày
        <br>
        • Khu vực khác: 3-5 ngày
        <br><br>

        Bạn vui lòng cung cấp địa chỉ
        để được hỗ trợ tốt hơn.
        `;

    }





    // SIZE

    if(
        text.includes("size") ||
        text.includes("kich thuoc")
    ){

        return `
        📏 Bên mình có nhiều size phù hợp:
        <br><br>

        S - M - L - XL
        <br><br>

        Bạn cho mình biết:
        <br>
        • Chiều cao
        <br>
        • Cân nặng
        <br>

        Mình sẽ tư vấn size phù hợp.
        `;

    }





    // CẢM ƠN

    if(
        text.includes("cam on") ||
        text.includes("thanks")
    ){

        return `
        Không có gì ạ ❤️

        <br><br>

        Cảm ơn bạn đã lựa chọn
        <b>Sang Anh Fashion</b>.
        `;

    }




    // KHÔNG HIỂU

    return `
    Mình chưa hiểu rõ câu hỏi này 😅
    <br><br>

    Bạn có thể hỏi mình về:
    <br>
    👗 Sản phẩm
    <br>
    🎁 Khuyến mãi
    <br>
    🛒 Giỏ hàng
    <br>
    💳 Thanh toán
    <br>
    🚚 Giao hàng
    `;
}
/*=========================================
PRODUCT AI SEARCH
=========================================*/


function productAI(message){

    let text = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g,"");


    if(typeof products === "undefined"){

        return null;

    }


    // tìm sản phẩm

    let result = products.filter(item => {


        let name = item.name
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g,"");


        return name.includes(text);


    });



    if(result.length > 0){


        let html = `
        Đây là sản phẩm bạn đang tìm 👗
        <br><br>
        `;


        result.slice(0,3).forEach(item=>{


            html += `

            <b>${item.name}</b>
            <br>

            💰 Giá:
            ${item.price.toLocaleString("vi-VN")}đ

            <br>

            📌 Danh mục:
            ${item.category}

            <br><br>

            `;


        });



        return html;


    }



    return null;

}





/*=========================================
OVERRIDE AI
=========================================*/


const oldBotReply = getBotReply;


getBotReply = function(message){


    let text = message
    .toLowerCase();



    // tìm sản phẩm trước

    let productResult = productAI(text);



    if(productResult){

        return productResult;

    }



    // câu hỏi tư vấn thời trang

    if(
        text.includes("di tiec") ||
        text.includes("du tiec")
    ){

        return `

        ✨ Nếu bạn đi tiệc,
        mình gợi ý các mẫu:

        <br><br>

        👗 Đầm Dự Tiệc
        <br>
        👗 Váy Luxury Black

        <br><br>

        Các mẫu này phù hợp phong cách
        sang trọng và nổi bật.

        `;

    }





    if(
        text.includes("cong so")
    ){

        return `

        💼 Đi làm công sở,
        bạn có thể chọn:

        <br><br>

        👗 Đầm Công Sở
        <br>
        👔 Áo Blazer Premium

        <br><br>

        Phong cách thanh lịch,
        chuyên nghiệp.

        `;

    }





    if(
        text.includes("nam") ||
        text.includes("ao nam")
    ){

        return `

        👔 Sản phẩm nam nổi bật:

        <br><br>

        • Áo Blazer Premium
        <br>
        • Áo Thun Basic
        <br>
        • Quần Tây Premium

        <br><br>

        Bạn muốn phong cách
        lịch lãm hay năng động?

        `;

    }




    return oldBotReply(message);


};