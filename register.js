function validateForm(event) {

    event.preventDefault();

    // Get Form Values

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email")
        .value.trim().toLowerCase();

    let accessCode = document.getElementById("password").value;

    let checkbox = document.getElementById("terms").checked;

    // Clear Previous Errors

    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("passwordError").innerText = "";
    document.getElementById("checkboxError").innerText = "";

    let isValid = true;

    // Name Validation

    if (name === "") {

        document.getElementById("nameError").innerText =
            "Please enter your demo name";

        isValid = false;
    }

    // Email Validation

    if (email === "") {

        document.getElementById("emailError").innerText =
            "Please enter your demo email";

        isValid = false;

    } else if (!/^[a-z0-9._-]+@example\.com$/.test(email)) {

        document.getElementById("emailError").innerText =
            "Please use an @example.com demo email";

        isValid = false;
    }

    // Demo Access Code Validation

    if (accessCode !== "DEMO123") {

        document.getElementById("passwordError").innerText =
            "Invalid demo access code";

        isValid = false;
    }

    // Checkbox Validation

    if (checkbox === false) {

        document.getElementById("checkboxError").innerText =
            "Please confirm that you understand this is a demo";

        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Get Existing Users

    let users = JSON.parse(
        localStorage.getItem("demoUsers")
    ) || [];

    // Check Duplicate Email

    let existingUser = users.find(
        user => user.email === email
    );

    if (existingUser) {

        document.getElementById("emailError").innerText =
            "Demo email is already registered";

        return;
    }

    // Create User Object

    let userData = {
        name: name,
        email: email
    };

    // Add New User

    users.push(userData);

    // Save Users in LocalStorage

    localStorage.setItem(
        "demoUsers",
        JSON.stringify(users)
    );

    alert("Demo Registration Successfully");

    document.getElementById("registrationForm").reset();

    window.location.href = "index.html";
}