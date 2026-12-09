/*=========================================
            FOOTER JAVASCRIPT
        CATERING WEBSITE
=========================================*/


document.addEventListener("DOMContentLoaded", function(){



    /*=====================================
            AUTO YEAR UPDATE
    =====================================*/


    const yearElement = document.querySelector(
        ".footer-year"
    );


    if(yearElement){

        yearElement.textContent =
        new Date().getFullYear();

    }





    /*=====================================
            SMOOTH SCROLL LINKS
    =====================================*/


    const footerLinks =
    document.querySelectorAll(
        '.footer a[href^="#"]'
    );


    footerLinks.forEach(function(link){


        link.addEventListener(
            "click",
            function(e){


                const target =
                document.querySelector(
                    this.getAttribute("href")
                );


                if(target){

                    e.preventDefault();


                    target.scrollIntoView({

                        behavior:"smooth"

                    });

                }


            }
        );


    });





    /*=====================================
            FOOTER SCROLL ANIMATION
    =====================================*/


    const footerBoxes =
    document.querySelectorAll(
        ".footer-box"
    );


    const observer =
    new IntersectionObserver(
        function(entries){


            entries.forEach(function(entry){


                if(entry.isIntersecting){


                    entry.target.classList.add(
                        "footer-show"
                    );


                }


            });


        },
        {

            threshold:.15

        }
    );



    footerBoxes.forEach(function(box){

        observer.observe(box);

    });





    /*=====================================
            WHATSAPP CLICK TRACK
    =====================================*/


    const whatsappBtn =
    document.querySelector(
        ".fa-whatsapp"
    );


    if(whatsappBtn){


        whatsappBtn.closest("a")
        .addEventListener(
            "click",
            function(){


                console.log(
                    "WhatsApp button clicked"
                );


            }
        );


    }





    /*=====================================
        PREVENT EMPTY LINKS
    =====================================*/


    const emptyLinks =
    document.querySelectorAll(
        '.footer a[href="#"]'
    );


    emptyLinks.forEach(function(link){


        link.addEventListener(
            "click",
            function(e){

                e.preventDefault();

            }
        );


    });



});