// JavaScript Document

document.addEventListener("DOMContentLoaded", function(){
    

    // ===== SLIDER =====
    const slides = document.querySelector(".slides");

    if(slides){
        const totalSlides = document.querySelectorAll(".slide").length;
        let index = 0;

        function moveSlide(){
            index++;

            if(index >= totalSlides){
                index = 0;
            }

            slides.style.transform = `translateX(-${index * 100}%)`;
        }

        setInterval(moveSlide, 6000);
    }
/*=========================
FLASH SALE COUNTDOWN
=========================*/

const endDate = new Date();

endDate.setDate(endDate.getDate() + 7);

function updateCountdown(){

const now = new Date().getTime();

const distance = endDate - now;

const days = Math.floor(distance / (1000 * 60 * 60 * 24));

const hours = Math.floor((distance % (1000*60*60*24))/(1000*60*60));

const minutes = Math.floor((distance % (1000*60*60))/(1000*60));

const seconds = Math.floor((distance % (1000*60))/1000);
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

if(daysEl && hoursEl && minutesEl && secondsEl){
    daysEl.innerHTML = days;
    hoursEl.innerHTML = hours;
    minutesEl.innerHTML = minutes;
    secondsEl.innerHTML = seconds;
}
}

setInterval(updateCountdown,1000);

updateCountdown();
/*==================================================
P0.3 - MENU SIDEBAR
==================================================*/

const menuToggle = document.getElementById("menu-toggle");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const closeMenu = document.getElementById("close-menu");

/*=========================
M? MENU
=========================*/

menuToggle.addEventListener("click", () => {

    sidebar.classList.add("active");

    overlay.classList.add("active");

    document.body.style.overflow = "hidden";

});

/*=========================
ÐÓNG MENU
=========================*/
function closeSidebar(){

    sidebar.classList.remove("active");

    overlay.classList.remove("active");

    document.body.style.overflow = "auto";

    menuToggle.classList.remove("open");

}

closeMenu.addEventListener("click", closeSidebar);

overlay.addEventListener("click", closeSidebar);

/*=========================
ÐÓNG KHI CLICK LINK
=========================*/

const menuLinks = document.querySelectorAll("#sidebar a");

menuLinks.forEach(link=>{

    link.addEventListener("click",()=>{

        closeSidebar();

    });

});

/*=========================
ESC
=========================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        closeSidebar();

    }

});

/*=========================
ANIMATION MENU
=========================*/

menuToggle.addEventListener("click",()=>{

    menuToggle.classList.toggle("open");

});
/*=================================
P0.4
=================================*/

const header = document.querySelector("header");

const backTop = document.getElementById("backTop");

window.addEventListener("scroll",function(){

    if(window.scrollY>80){

        header.classList.add("scrolled");

        backTop.classList.add("show");

    }else{

        header.classList.remove("scrolled");

        backTop.classList.remove("show");

    }

});

/* BACK TO TOP */

backTop.addEventListener("click",function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/* ACTIVE MENU */

const navLinks=document.querySelectorAll("nav a");

navLinks.forEach(link=>{

    link.addEventListener("click",function(){

        navLinks.forEach(item=>item.classList.remove("active"));

        this.classList.add("active");

    });

});
});
function openDetail(id){

    const product = products.find(item => item.id === id);

    localStorage.setItem("detailProduct", JSON.stringify(product));

    window.location.href = "chitiet.html";

}