/*=========================================
        MOBILE MENU & HEADER JS
        ROYAL FEAST CATERING
=========================================*/

function initHeader() {
    const menuToggle = document.getElementById("menuToggle");
    const mobileNav = document.getElementById("mobileNav");
    const mobileOverlay = document.getElementById("mobileOverlay");

    if (!menuToggle || !mobileNav) {
        return;
    }

    /*=========================================
            OPEN / CLOSE MOBILE MENU
    =========================================*/

    function openMenu() {
        menuToggle.classList.add("active");
        mobileNav.classList.add("active");
        if (mobileOverlay) {
            mobileOverlay.classList.add("active");
        }
        document.body.classList.add("menu-open");
        menuToggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        menuToggle.classList.remove("active");
        mobileNav.classList.remove("active");
        if (mobileOverlay) {
            mobileOverlay.classList.remove("active");
        }
        document.body.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", function (event) {
        event.stopPropagation();
        if (mobileNav.classList.contains("active")) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    /*=========================================
            MOBILE OVERLAY CLICK
    =========================================*/

    if (mobileOverlay) {
        mobileOverlay.addEventListener("click", function () {
            closeMenu();
        });
    }

    /*=========================================
            MOBILE NAV LINK CLICK
    =========================================*/

    const mobileLinks = mobileNav.querySelectorAll("a");
    mobileLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    /*=========================================
            MOBILE DROPDOWN BUTTON CLICK
    =========================================*/

    const dropdownBtns = mobileNav.querySelectorAll(".mobile-dropdown-btn");
    dropdownBtns.forEach(function (btn) {
        btn.addEventListener("click", function (event) {
            event.stopPropagation();
            const parent = btn.closest(".mobile-dropdown");
            if (parent) {
                parent.classList.toggle("active");
            }
        });
    });

    /*=========================================
            CLICK OUTSIDE
    =========================================*/

    document.addEventListener("click", function (event) {
        if (
            mobileNav.classList.contains("active") &&
            !mobileNav.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    /*=========================================
            ESC KEY
    =========================================*/

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mobileNav.classList.contains("active")) {
            closeMenu();
        }
    });

    /*=========================================
            CLOSE MENU AFTER RESIZE
    =========================================*/

    window.addEventListener("resize", function () {
        if (window.innerWidth > 991 && mobileNav.classList.contains("active")) {
            closeMenu();
        }
    });
}

/* Run initHeader if element is already present */
document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("menuToggle")) {
        initHeader();
    }
});
