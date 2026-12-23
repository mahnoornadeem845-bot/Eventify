
 // ===============================
 // SIGNUP PAGE
 // ===============================

// Select Signup Elements
let fullname = document.getElementById("fullname");
let signupUsername = document.getElementById("name");
let signupEmail = document.getElementById("email");
let signupPassword = document.getElementById("password");
let confirmPassword = document.getElementById("confirm-password");

let signupBtn = document.getElementById("signup-btn");

// Signup Button Click Event
if (signupBtn) {

    signupBtn.addEventListener("click", function() {

        if (
            fullname.value.trim() == "" ||
            signupUsername.value.trim() == "" ||
            signupEmail.value.trim() == "" ||
            signupPassword.value == "" ||
            confirmPassword.value == ""
        ) {
            alert("Please fill all fields!");
        }

        else if (signupPassword.value != confirmPassword.value) {
            alert("Signup Error! Passwords do not match.");
        }

        else {
            alert("Sign Up Completed!");
        }

    });

}


// ===============================
// LOGIN PAGE
// ===============================

// Select Login Elements
let loginUsername = document.getElementById("name");
let loginPassword = document.getElementById("password");
let loginBtn = document.getElementById("login-btn");

// Login Button Click Event
if (loginBtn) {

    loginBtn.addEventListener("click", function() {

        if (
            loginUsername.value.trim() == "" ||
            loginPassword.value == ""
        ) {
            alert("Please fill all fields!");
        }

        else {
            alert("Login Completed!");
        }

    });

}


// ===============================
// BOOKING PAGE
// ===============================

// Select Booking Elements
let bookingName = document.getElementById("name");
let phoneNumber = document.getElementById("phone-number");

let checkboxes = document.querySelectorAll('input[name="items"]');

let bookingForm = document.getElementById("booking-form");


// Checkbox Change Event
checkboxes.forEach(function(checkbox) {

    checkbox.addEventListener("change", function() {

        let quantity = document.querySelector(
            `.quantity[data-item="${checkbox.value}"]`
        );

        if (quantity) {

            if (checkbox.checked) {
                quantity.disabled = false;
            }

            else {
                quantity.disabled = true;
                quantity.value = "";
            }

        }

    });

});


// Event Prices
let eventPrices = {

    "Musical Night": 3000,
    "Art Exhibition": 2500,
    "Business Conference": 2500,
    "Photography Workshop": 1500,
    "Book Fair": 1000,
    "Food Carnival": 1000,
    "Tech Summit": 2000,
    "Comedy Night": 2000,
    "Fashion Show": 3500

};


// Booking Form Submit Event
if (bookingForm) {

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        // Check Empty Fields
        if (
            bookingName.value.trim() == "" ||
            phoneNumber.value.trim() == ""
        ) {
            alert("Please enter your Name and Phone Number!");
            return;
        }

        let totalBill = 0;
        let selectedEvents = 0;
        let validQuantity = true;

        // Calculate Total Bill
        checkboxes.forEach(function(checkbox) {

            if (checkbox.checked) {

                let quantity = document.querySelector(
                    `.quantity[data-item="${checkbox.value}"]`
                );

                if (!quantity) {
                    validQuantity = false;
                    return;
                }

                let tickets = Number(quantity.value);

                if (
                    !Number.isInteger(tickets) ||
                    tickets < 1 ||
                    tickets > 20
                ) {
                    validQuantity = false;
                    return;
                }

                totalBill += eventPrices[checkbox.value] * tickets;

                selectedEvents++;

            }

        });


        // Check Selected Events
        if (selectedEvents == 0) {

            alert("Please select at least one event!");

        }

        // Check Quantity
        else if (!validQuantity) {

            alert("Please enter a valid quantity between 1 and 20!");

        }

        // Booking Successful
        else {

            alert(
                "Booking Completed!\n\n" +
                "Name: " + bookingName.value +
                "\nPhone: " + phoneNumber.value +
                "\nTotal Events: " + selectedEvents +
                "\nTotal Bill: Rs. " + totalBill
            );

        }

    });

}


// ===============================
// CONTACT PAGE
// ===============================

// Select Contact Elements
let contactName = document.getElementById("name");
let contactEmail = document.getElementById("email");
let contactPhone = document.getElementById("phone-number");
let contactMessage = document.getElementById("message");

let submitBtn = document.getElementById("submit-btn");

// Contact Button Click Event
if (submitBtn) {

    submitBtn.addEventListener("click", function() {

        if (
            contactName.value.trim() == "" ||
            contactEmail.value.trim() == "" ||
            contactPhone.value.trim() == "" ||
            contactMessage.value.trim() == ""
        ) {
            alert("Please fill all fields!");
        }

        else {

            alert("Your Message Submitted Successfully!");

            contactName.value = "";
            contactEmail.value = "";
            contactPhone.value = "";
            contactMessage.value = "";

        }

    });

}
