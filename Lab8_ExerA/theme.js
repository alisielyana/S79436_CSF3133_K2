// ================= CURRENT YEAR =================

const yearElement = document.getElementById("currentYear");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ================= WELCOME TOAST =================

document.addEventListener("DOMContentLoaded", function () {

    const toastElement = document.getElementById("welcomeToast");

    if (toastElement) {

        const welcomeToast = new bootstrap.Toast(toastElement, {
            delay: 4000
        });

        setTimeout(function () {
            welcomeToast.show();
        }, 1500);

    }

});


// ================= CLOSE MOBILE NAVBAR =================

const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarCollapse = document.getElementById("mainNavbar");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarCollapse.classList.contains("show")) {

            const navbar = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

            navbar.hide();

        }

    });

});


// ================= ACTIVE NAVIGATION LINK =================

const pageSections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    pageSections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

});


// ================= BOOKING FORM VALIDATION =================

const bookingForm = document.getElementById("bookingForm");

const successAlert = document.getElementById("successAlert");

const checkInDate = document.getElementById("checkIn");


// Prevent selecting past dates
if (checkInDate) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    checkInDate.setAttribute("min", localToday);

}


// Form submission
bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    event.stopPropagation();


    // Check form validity
    if (!bookingForm.checkValidity()) {

        bookingForm.classList.add("was-validated");

        successAlert.classList.add("d-none");

        return;

    }


    // Display success message
    bookingForm.classList.add("was-validated");

    successAlert.classList.remove("d-none");


    // Reset form
    bookingForm.reset();

    bookingForm.classList.remove("was-validated");


    // Scroll to success message
    successAlert.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});