/* 
Function: checkMissing()
Purpose: 
- Loops through all required fields (with class 'required')
- Counts how many fields are empty
- Updates the <span id="missing-count"> with the number of missing fields
- Provides dynamic visual feedback for incomplete fields
*/
function checkMissing() {
    // Select all elements with class "required"
    const requiredFields = document.querySelectorAll(".required");

    let missingCount = 0;

    // Loop through required fields
    requiredFields.forEach(function(field) {
        if (field.value.trim() === "") {
            missingCount++;
        }
    });

    // Get the span element
    const missingSpan = document.getElementById("missing-count");

    // Update message
    if (missingCount > 0) {
        missingSpan.textContent = missingCount + " required field(s) missing.";
    } else {
        missingSpan.textContent = "All required fields completed.";
    }
}
document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("contactForm");
    form.addEventListener("submit", validateForm);
    const submitBtn = document.getElementById("submitBtn");

    submitBtn.addEventListener("click", function() {
        validateForm({ preventDefault: () => {} }); // optional, if form submits manually
        form.requestSubmit(); // triggers form submission if validation passes
    });

    const form = document.getElementById("contactForm");

    form.addEventListener("submit", validateForm);

});
/* 
Function: validateEmail()
Purpose:
- Checks the email input field
- Ensures it has at least 8 characters
- Adds the 'invalid-email' class to highlight invalid input
- Removes 'invalid-email' class if email becomes valid
- Returns true if valid, false if invalid
*/
function validateEmail() {
    const emailInput = document.getElementById("email");
    const emailValue = emailInput.value.trim();

    if (emailValue.length < 8) {
        // Add invalid class
        emailInput.classList.add("invalid-email");
        return false;
    } else {
        // Remove invalid class if previously added
        emailInput.classList.remove("invalid-email");
        return true;
    }
}

/* 
Function: validateForm(event)
Purpose:
- Runs checkMissing() to update missing count
- Runs validateEmail() to check the email input
- Prevents form submission if any required field is missing or email is invalid
- Displays an alert message to the user with missing/invalid fields
*/
function validateForm(event) {
    // Run checkMissing() to update missing-count
    checkMissing();

    // Run validateEmail() to check email
    const emailIsValid = validateEmail();

    // Count missing required fields
    const requiredFields = document.querySelectorAll(".required");
    let missingCount = 0;

    requiredFields.forEach(function(field) {
        if (field.value.trim() === "") {
            missingCount++;
        }
    });

    // Prevent form submission if any required field is missing or email invalid
    if (missingCount > 0 || !emailIsValid) {
        event.preventDefault();
    }
    if (missingCount > 0 || !emailIsValid) {
    event.preventDefault();

    // Display alert with message
    let message = "";

    if (missingCount > 0) {
        message += missingCount + " required field(s) missing.\n";
    }

    if (!emailIsValid) {
        message += "Email must be at least 8 characters.";
    }

    alert(message);
}
}