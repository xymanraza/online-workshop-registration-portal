
// Workshop Registration Fees
const workshopFees = {
    ai: 2000,
    web: 3000,
    cyber: 2500
};

// Get form elements
const workshopSelect = document.getElementById("workshop");
const participantsInput = document.getElementById("participants");
const totalFeeInput = document.getElementById("totalFee");

const registrationForm = document.getElementById("registrationForm");
const confirmation = document.getElementById("confirmation");

// Function to select a workshop from its card
function selectWorkshop(workshop) {

    workshopSelect.value = workshop;

    calculateFee();

    document.getElementById("registration").scrollIntoView({
        behavior: "smooth"
    });
}

// Function to calculate total registration fee
function calculateFee() {

    const selectedWorkshop = workshopSelect.value;
    const participants = Number(participantsInput.value);

    const fee = workshopFees[selectedWorkshop] || 0;

    if (
        selectedWorkshop !== "" &&
        Number.isInteger(participants) &&
        participants > 0
    ) {
        const total = fee * participants;

        totalFeeInput.value = "Rs. " + total.toLocaleString("en-PK");
    } else {
        totalFeeInput.value = "Rs. 0";
    }
}

// Automatically calculate when workshop changes
workshopSelect.addEventListener("change", calculateFee);

// Automatically calculate when participants change
participantsInput.addEventListener("input", calculateFee);

// Form Submission and Validation
registrationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const studentName = document.getElementById("studentName").value.trim();
    const regNumber = document.getElementById("regNumber").value.trim();
    const email = document.getElementById("email").value.trim();

    const selectedWorkshop = workshopSelect.value;
    const participants = Number(participantsInput.value);

    // Check participant number
    if (
        participantsInput.value.trim() === "" ||
        !Number.isInteger(participants) ||
        participants <= 0
    ) {
        participantsInput.setCustomValidity(
            "Enter a positive whole number."
        );
    } else {
        participantsInput.setCustomValidity("");
    }

    // Check form validity
    if (!registrationForm.checkValidity()) {

        event.stopPropagation();

        registrationForm.classList.add("was-validated");

        confirmation.style.display = "none";

        return;
    }

    // Calculate final fee
    const fee = workshopFees[selectedWorkshop];
    const total = fee * participants;

    const workshopName =
        workshopSelect.options[workshopSelect.selectedIndex].text;

    // Display confirmation message
    confirmation.innerHTML = `
        <h5>Registration Successful!</h5>
        <p><strong>Student Name:</strong> ${escapeHTML(studentName)}</p>
        <p><strong>Workshop:</strong> ${escapeHTML(workshopName)}</p>
        <p><strong>Participants:</strong> ${participants}</p>
        <p><strong>Total Fee:</strong> Rs. ${total.toLocaleString("en-PK")}</p>
    `;

    confirmation.style.display = "block";

    confirmation.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});

// Safely display text entered by the student
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(character) {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return replacements[character];
    });
}

// Reset Form
registrationForm.addEventListener("reset", function() {

    setTimeout(function() {

        totalFeeInput.value = "Rs. 0";

        registrationForm.classList.remove("was-validated");

        participantsInput.setCustomValidity("");

        confirmation.style.display = "none";
        confirmation.innerHTML = "";

    }, 0);

});
