// 1. Automatic Slideshow with Indicator Dots
let slideIndex = 0;

function showSlides() {
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    dots[slideIndex - 1].className += " active-dot";

    setTimeout(showSlides, 3000);
}

// Start slideshow immediately
showSlides();

// 2. Volunteer Registration Progress Bar with Percentage, Slot Counter & Reset
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("resetBtn");
const bar = document.getElementById("bar");
const statusMsg = document.getElementById("statusMsg");
const slotCounter = document.getElementById("slotCounter");

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        let volunteers = progress / 10;

        bar.style.width = progress + "%";
        bar.innerHTML = progress + "%";
        slotCounter.innerHTML = volunteers + " / 10 Slots Filled";

        if (progress === 100) {
            statusMsg.innerHTML = "Registration full!";
            joinBtn.disabled = true;
        }
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    bar.style.width = "0%";
    bar.innerHTML = "0%";
    slotCounter.innerHTML = "0 / 10 Slots Filled";
    statusMsg.innerHTML = "";
    joinBtn.disabled = false;
});

// 3. Independent Collapsible FAQ Items with '+' / '−' Toggle
const collapsibles = document.querySelectorAll(".collapsible");

for (let i = 0; i < collapsibles.length; i++) {
    collapsibles[i].addEventListener("click", function () {
        const panel = this.nextElementSibling;
        const icon = this.querySelector(".faq-icon");

        if (panel.style.display === "block") {
            panel.style.display = "none";
            icon.innerHTML = "+";
        } else {
            panel.style.display = "block";
            icon.innerHTML = "&minus;";
        }
    });
}
