// Password Hash Function

async function hashPassword(password) {
  let data = new TextEncoder().encode(password);
  //TextEncoder string ko UTF-8 bytes mein convert karta hai.

  let hash = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  // crypto — Browser ki built-in Web Crypto API hai.
  // subtle — Cryptographic operations perform karne ke liye interface hai.
  // digest() — Data ka hash generate karta hai.
  // "SHA-256" — Hashing algorithm ka naam hai.
}

// Login Function

async function loginUser(event) {
  event.preventDefault();

  // Get input values

  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  // Clear previous errors

  document.getElementById("loginEmailError").innerText = "";
  document.getElementById("loginPasswordError").innerText = "";

  let isValid = true;

  // Email Validation

  if (email.trim() === "") {
    document.getElementById("loginEmailError").innerText =
      "Please enter your email";

    isValid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("loginEmailError").innerText =
      "Please enter a valid email";

    isValid = false;
  }

  // Password Validation

  if (password.trim() === "") {
    document.getElementById("loginPasswordError").innerText =
      "Please enter your password";

    isValid = false;
  }

  // Check Login Details

  if (isValid === true) {
    // Get registered users

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Convert password into hash

    let passwordHash = await hashPassword(password);

    // Find registered user

    let user = users.find(
      (user) =>
        user.email.trim().toLowerCase() === email.trim().toLowerCase() &&
        user.passwordHash === passwordHash,
    );

    // Login Success

    if (user) {
      // Store currently logged-in user
      localStorage.setItem("loggedInUser", user.name);

      alert("Login Successfully");

      document.getElementById("loginForm").reset();

      // Redirect to To-Do List
      window.location.href = "todo.html";
    } else {
      alert("Invalid Email or Password");
    }
  }
}
