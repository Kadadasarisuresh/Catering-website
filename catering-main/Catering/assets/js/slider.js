/*=========================================
            HERO IMAGE SLIDER JS
        ROYAL FEAST CATERING
=========================================*/


document.addEventListener("DOMContentLoaded", function(){



    const slides = document.querySelectorAll(
        ".hero-slide"
    );



    if(slides.length === 0){

        return;

    }



    let currentSlide = 0;



    /*
        Initial Active Slide
    */

    slides[currentSlide].classList.add(
        "active"
    );





    /*=====================================
            CHANGE SLIDE FUNCTION
    =====================================*/


    function changeSlide(){


        // remove current

        slides[currentSlide]
        .classList.remove("active");



        // next slide

        currentSlide++;



        if(currentSlide >= slides.length){

            currentSlide = 0;

        }



        // add active

        slides[currentSlide]
        .classList.add("active");



    }





    /*=====================================
            AUTO PLAY
    =====================================*/


    setInterval(

        changeSlide,

        5000

    );



});