/*=========================================
        GALLERY.JS
=========================================*/

document.addEventListener("DOMContentLoaded", () => {

    /*=====================================
            FILTER BUTTONS
    =====================================*/

    const filterButtons = document.querySelectorAll(".gallery-filter button");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

        });

    });



    /*=====================================
            FADE ANIMATION
    =====================================*/

    const fadeItems = document.querySelectorAll(

        ".gallery-card, .counter-box, .video-card"

    );

    const observer = new IntersectionObserver((entries)=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                entry.target.classList.add("show");

            }

        });

    },{

        threshold:0.2

    });

    fadeItems.forEach(item=>{

        item.classList.add("fade-up");

        observer.observe(item);

    });



    /*=====================================
            BACK TO TOP
    =====================================*/

    const backToTop = document.getElementById("backToTop");

    window.addEventListener("scroll",()=>{

        if(window.scrollY>400){

            backToTop.classList.add("show");

        }

        else{

            backToTop.classList.remove("show");

        }

    });

    if(backToTop){

        backToTop.addEventListener("click",(e)=>{

            e.preventDefault();

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    }



    /*=====================================
            IMAGE LIGHTBOX
    =====================================*/

    const galleryImages = document.querySelectorAll(".gallery-card img");

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `

        <span class="close-lightbox">&times;</span>

        <img class="lightbox-img" src="" alt="">

    `;

    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector(".lightbox-img");

    const closeBtn = lightbox.querySelector(".close-lightbox");



    galleryImages.forEach(img=>{

        img.addEventListener("click",()=>{

            lightbox.classList.add("show");

            lightboxImg.src = img.src;

        });

    });



    closeBtn.addEventListener("click",()=>{

        lightbox.classList.remove("show");

    });



    lightbox.addEventListener("click",(e)=>{

        if(e.target===lightbox){

            lightbox.classList.remove("show");

        }

    });



    /*=====================================
            ESC KEY CLOSE
    =====================================*/

    document.addEventListener("keydown",(e)=>{

        if(e.key==="Escape"){

            lightbox.classList.remove("show");

        }

    });

});