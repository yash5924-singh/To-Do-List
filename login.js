function loginUser(event) {

    event.preventDefault();

    let email = document.getElementById("loginEmail")
        .value.trim().toLowerCase();

    let accessCode = document.getElementById("loginPassword").value;

    document.getElementById("loginEmailError").innerText = "";
    document.getElementById("loginPasswordError").innerText = "";

    let isValid = true;

    // Email Validation

    if (email === "") {

        document.getElementById("loginEmailError").innerText =
            "Please enter your demo email";

        isValid = false;

    } else if (!/^[a-z0-9._-]+@example\.com$/.test(email)) {

        document.getElementById("loginEmailError").innerText =
            "Please use an @example.com demo email";

        isValid = false;
    }

    // Demo Access Code Validation

    if (accessCode !== "DEMO123") {

        document.getElementById("loginPasswordError").innerText =
            "Invalid demo access code";

        isValid = false;
    }

    if (!isValid) {
        return;
    }

    // Get Registered Users

    let users = JSON.parse(
        localStorage.getItem("demoUsers")
    ) || [];

    // Find Registered User

    let user = users.find(
        user => user.email === email
    );

    if (user) {

        localStorage.setItem(
            "demoLoggedInUser",
            JSON.stringify({
                name: user.name,
                email: user.email
            })
        );

        alert("Demo Login Successfully");

        document.getElementById("loginForm").reset();

        window.location.href = "todo.html";

    } else {

        document.getElementById("loginEmailError").innerText =
            "Demo account not found. Please register first.";
    }
}