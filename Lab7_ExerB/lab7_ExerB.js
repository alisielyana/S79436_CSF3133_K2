// Select all 4 required form fields and progress elements
const fields = document.querySelectorAll(".track-field");
const progressBar = document.getElementById("formProgressBar");
const statusMsg = document.getElementById("formStatusMsg");
const fieldCounter = document.getElementById("fieldCounter");
const joinForm = document.getElementById("joinForm");

// Update progress bar (+25% per filled field, -25% when cleared)
function updateFormProgress() {
    let filledCount = 0;

    for (let i = 0; i < fields.length; i++) {
        const checkBadge = document.getElementById("check-" + fields[i].id);

        if (fields[i].value.trim() !== "") {
            filledCount++;
            if (checkBadge) {
                checkBadge.innerHTML = "&#10003;";
            }
        } else {
            if (checkBadge) {
                checkBadge.innerHTML = "";
            }
        }
    }

    let percentage = filledCount * 25;
    progressBar.style.width = percentage + "%";
    progressBar.innerHTML = percentage + "%";
    fieldCounter.innerHTML = filledCount + " / 4 Fields Completed";

    // Change bar color to green and display message at 100%
    if (percentage === 100) {
        progressBar.style.backgroundColor = "#16a34a";
        statusMsg.innerHTML = "Ready to submit!";
    } else {
        progressBar.style.backgroundColor = "#f97316";
        statusMsg.innerHTML = "";
    }
}

// Listen for typing ('input') and dropdown selection ('change') on all fields
for (let i = 0; i < fields.length; i++) {
    fields[i].addEventListener("input", updateFormProgress);
    fields[i].addEventListener("change", updateFormProgress);
}

// Handle form submission cleanly
joinForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Registration submitted! Welcome to KampusFit Student Club.");
});
