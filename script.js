
/* =========================================
   1. SELECT HTML ELEMENTS
========================================= */

// Find the hamburger button
const menuToggle = document.getElementById("menu-toggle");

// Find the navigation menu
const navLinks = document.getElementById("nav-links");

// Find all navigation links
const navItems = document.querySelectorAll(".nav-links a");


/* =========================================
   2. OPEN AND CLOSE THE MENU
========================================= */

function closeMenu() {

    // Remove active class from the button
    menuToggle.classList.remove("active");

    // Remove active class from navigation
    navLinks.classList.remove("active");

    // Update accessibility information
    menuToggle.setAttribute("aria-expanded", "false");

    // Update button description
    menuToggle.setAttribute("aria-label", "Open navigation menu");

}


function toggleMenu() {

    // Check whether the menu is currently open
    const isOpen = navLinks.classList.toggle("active");

    // Synchronise the hamburger animation
    menuToggle.classList.toggle("active", isOpen);

    // Update accessibility information
    menuToggle.setAttribute("aria-expanded", String(isOpen));

    // Update button description
    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

}


/* =========================================
   3. MENU BUTTON EVENT
========================================= */

menuToggle.addEventListener("click", toggleMenu);


/* =========================================
   4. CLOSE MENU AFTER CLICKING A LINK
========================================= */

navItems.forEach(function(link) {

    link.addEventListener("click", function() {

        closeMenu();

    });

});


/* =========================================
   5. CLOSE MENU WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener("click", function(event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedButton = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedButton) {

        closeMenu();

    }

});


/* =========================================
   6. CLOSE MENU WITH ESCAPE KEY
========================================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeMenu();

    }

});
