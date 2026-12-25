// Error 1 (grade.html, Line 9): onsubmit="checkMark()" was missing 'return', causing the page to reload and erase the result.
// Error 2 (grade.html, Line 17): onclick="showtable()" had wrong capitalization (should be showTable()).
// Error 3 (grade.html, Line 19): <script src="grades.js"> linked to the wrong filename instead of "grade.js".
// Error 4 (grade.js, Line 3): Mismatched closing parenthesis in document.forms["gradeForm"]["mark") instead of ["mark"].
// Error 5 (grade.js, Line 5): Single '=' assignment used in if (name = "") instead of comparison '==='.
// Error 6 (grade.js, Line 9): Misspelled function isNan(mark) instead of isNaN(mark).
// Error 7 (grade.js, Line 14): Logical AND '&&' used in if (mark < 0 && mark > 100) instead of logical OR '||'.
// Error 8 (grade.js, Line 28): Wrong capitalization in getElementByID("result") instead of getElementById("result").
// Error 9 (grade.js, Line 30): British spelling 'style.colour' used instead of 'style.color'.
// Error 10 (grade.js, Line 31): Returned 'true' at the end of checkMark(), refreshing the page (should return 'false').
// Error 11 (grade.js, Line 38): Loop started at i = 1 instead of i = 0, skipping grade "A".
// Error 12 (grade.js, Line 42): Wrong capitalization in '.innerHtml' instead of '.innerHTML'.

// Validate inputs, calculate grade, and display coloured result + timestamp
function checkMark() {
    let name = document.forms["gradeForm"]["name"].value.trim();
    let mark = document.forms["gradeForm"]["mark"].value.trim();

    // Case 1: Check for empty name
    if (name === "") {
        alert("Name must be filled out.");
        return false;
    }

    // Part 2 Step 5: Check for empty mark
    if (mark === "") {
        alert("Mark field cannot be empty.");
        return false;
    }

    // Case 2: Check for non-numeric input
    if (isNaN(mark)) {
        alert("Please enter a valid numeric value.");
        return false;
    }

    // Convert mark to number and check 0-100 range (Case 3)
    mark = Number(mark);
    if (mark < 0 || mark > 100) {
        alert("Mark must be between 0 and 100.");
        return false;
    }

    // Determine grade and display colour (Part 2 Step 6)
    let grade;
    let colour;

    if (mark >= 80) {
        grade = "A";
        colour = "green";
    } else if (mark >= 65) {
        grade = "B";
        colour = "green";
    } else if (mark >= 50) {
        grade = "C";
        colour = "orange";
    } else {
        grade = "F";
        colour = "red";
    }

    // Display grade result in colour
    let resultEl = document.getElementById("result");
    resultEl.innerHTML = name + " got grade " + grade;
    resultEl.style.color = colour;

    // Part 2 Step 8: Display date and time checked
    document.getElementById("checkedTime").innerHTML = "Checked on: " + new Date();

    // Prevent form submission from refreshing the page
    return false;
}

// Part 2 Step 7: Put a random whole number (0-100) into the mark input
function randomMark() {
    let rand = Math.floor(Math.random() * 101);
    document.getElementById("mark").value = rand;
}

// Case 5: Display all four grades (A, B, C, F) in a table
function showTable() {
    let grades = ["A", "B", "C", "F"];
    let ranges = ["80-100", "65-79", "50-64", "0-49"];

    let tableHTML = "<table><thead><tr><th>Grade</th><th>Mark range</th></tr></thead><tbody>";
    for (let i = 0; i < grades.length; i++) {
        tableHTML += "<tr><td><strong>" + grades[i] + "</strong></td><td>" + ranges[i] + "</td></tr>";
    }
    tableHTML += "</tbody></table>";

    document.getElementById("tableContainer").innerHTML = tableHTML;
}
