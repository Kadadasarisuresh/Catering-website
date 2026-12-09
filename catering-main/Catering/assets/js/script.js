document.addEventListener("DOMContentLoaded", function(){


    // LOAD HEADER

    fetch("components/header.html")

    .then(response => response.text())

    .then(data => {

        document.getElementById("header").innerHTML = data;


        // header loaded tarvatha JS initialize

        if(typeof initHeader === "function"){

            initHeader();

        }


    });



    // LOAD FOOTER


    fetch("components/footer.html")

    .then(response => response.text())

    .then(data => {

        document.getElementById("footer").innerHTML = data;


    });



});