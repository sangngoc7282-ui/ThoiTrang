document.getElementById("loginForm").addEventListener("submit", function(e){
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    // Tài khoản mẫu
    let user = "admin";
    let pass = "123456";

    if(username === user && password === pass){

        alert("✅ Đăng nhập thành công!");

        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

    }else{

        alert("❌ Tên đăng nhập hoặc mật khẩu không đúng!");

    }
});

