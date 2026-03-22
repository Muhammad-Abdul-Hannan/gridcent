// ======== Navbar Toggle ==========
export function initializeNavToggle() {
    const openNav = document.querySelector(".navToggle .open");
    const closeNav = document.querySelector(".navToggle .close");
    const navbar = document.querySelector("nav .navitems");
    const navitems = document.querySelectorAll("nav .navitems .navitem");
    // Media query to check if the screen width is less than 640px
    const isMobileScreen = window.matchMedia("(max-width: 640px)");

    if (openNav) {
        openNav.addEventListener("click", function () {
            navbar.style = "visibility: visible; max-width: 65%; max-height: 500px; opacity: 1; transition: all 0.5s ease-in-out;";
            closeNav.style = "visibility: visible; opacity: 1;";
            openNav.style = "visibility: hidden; opacity: 0;";
        });
    }

    if (closeNav) {
        closeNav.addEventListener("click", function () {
            closeNavbar();
        });
    }

    // Function to close the navbar
    function closeNavbar() {
        navbar.style = "visibility: hidden; max-width: 0; max-height: 0; opacity: 0; transition: all 0.5s ease-in-out;";
        openNav.style = "visibility: visible; opacity: 1;";
        closeNav.style = "visibility: hidden; opacity: 0;";
    }

    // Add click event listener to each nav item
    navitems.forEach(item => {
        item.addEventListener("click", function () {
            if (isMobileScreen.matches) { // Only close on small screens
                closeNavbar();
            }
        });
    });
}


// ======== Change Navbar Styles on Scroll ==========
export function initializeNavStyleChange() {
    const navbar = document.querySelector("nav");

    window.addEventListener("scroll", function () {
        // If the user has scrolled more than 20px from the top
        if (window.scrollY > 40) {
            navbar.style.backdropFilter = "blur(65px)"; // Apply blur effect
            navbar.style.height = "80px"; // Set height to 80px
            navbar.style.backgroundColor = "rgba(24, 24, 24, 0.8)";
        } else if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight) {
            // If the user has scrolled to the bottom
            navbar.style.backdropFilter = "blur(10px)";
            navbar.style.height = "120px";
            navbar.style.backgroundColor = "rgba(24, 24, 24, 0.1)";
        } else {
            navbar.style.backdropFilter = "blur(10px)";
            navbar.style.height = "120px";
            navbar.style.backgroundColor = "rgba(24, 24, 24, 0.1)";
        }
    });
}