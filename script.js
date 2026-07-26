/* =========================================
   MOBILE MENU
========================================= */


function toggleMenu() {

    const navMenu = document.getElementById("navMenu");

    navMenu.classList.toggle("active");

}



/* =========================================
   CLOSE MOBILE MENU
========================================= */


const navLinks = document.querySelectorAll("#navMenu a");


navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        document

            .getElementById("navMenu")

            .classList

            .remove("active");

    });

});