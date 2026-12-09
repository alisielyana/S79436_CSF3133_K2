// 4. Kawalan Automatic Slideshow
const slides = document.querySelectorAll('.carousel-item');
const slideCounter = document.getElementById('slide-counter');
let currentSlide = 0;

function rotateCarousel() {
    if (slides.length === 0) return;
    slides[currentSlide].classList.remove('active-slide');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active-slide');
    
    if (slideCounter) {
        slideCounter.textContent = `0${currentSlide + 1} / 0${slides.length}`;
    }
}

setInterval(rotateCarousel, 3500);

// 6. Kawalan Animasi Progress Bar
function runMeters() {
    const meterFills = document.querySelectorAll('.meter-fill');
    meterFills.forEach(bar => {
        const targetPercent = bar.getAttribute('data-level');
        const labelId = bar.getAttribute('data-label');
        const labelElement = document.getElementById(labelId);

        bar.style.width = '0%';
        setTimeout(() => {
            bar.style.width = targetPercent + '%';
            if (labelElement) {
                labelElement.textContent = targetPercent + '%';
            }
        }, 150);
    });
}

window.addEventListener('load', runMeters);

const replayBtn = document.getElementById('replayMeterBtn');
if (replayBtn) {
    replayBtn.addEventListener('click', runMeters);
}

// 7. Kawalan Collapsible Section (Accordion)
const triggers = document.querySelectorAll('.accordion-trigger');

triggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const isOpen = trigger.classList.contains('is-open');
        const panel = trigger.nextElementSibling;
        const symbol = trigger.querySelector('.acc-symbol');

        trigger.classList.toggle('is-open');

        if (!isOpen) {
            panel.style.maxHeight = panel.scrollHeight + 'px';
            if (symbol) symbol.textContent = '−';
        } else {
            panel.style.maxHeight = null;
            if (symbol) symbol.textContent = '+';
        }
    });
});

// Pengesahan Borang Log Masuk
const accessForm = document.getElementById('clientAccessForm');
if (accessForm) {
    accessForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const emailInput = document.getElementById('userEmail').value;
        alert(`Selamat datang, ${emailInput}! Akses ruang klien Alsyna Fhmi telah disahkan.`);
        accessForm.reset();
    });
}
