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

async function loginUser(event) {
  event.preventDefault();

  let email = document.getElementById("loginEmail").value;
  let password = document.getElementById("loginPassword").value;

  document.getElementById("loginEmailError").innerText = "";
  document.getElementById("loginPasswordError").innerText = "";

  let isValid = true;

  if (email.trim() === "") {
    document.getElementById("loginEmailError").innerText =
      "Please enter your email";

    isValid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("loginEmailError").innerText =
      "Please enter a valid email";

    isValid = false;
  }

  if (password.trim() === "") {
    document.getElementById("loginPasswordError").innerText =
      "Please enter your password";

    isValid = false;
  }

  if (isValid === true) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let passwordHash = await hashPassword(password);

    let user = users.find(
      (user) =>
        user.email.trim().toLowerCase() === email.trim().toLowerCase() &&
        user.passwordHash === passwordHash,
    );

    if (user) {
      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          name: user.name,
          email: user.email,
        }),
      );

      alert("Login Successfully");

      document.getElementById("loginForm").reset();

      window.location.href = "todo.html";
    } else {
      alert("Invalid Email or Password");
    }
  }
}
