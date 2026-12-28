let today = new Date();
let year = today.getFullYear();
let month = String(today.getMonth() + 1).padStart(2, "0");
let day = String(today.getDate()).padStart(2, "0");

let currentDate = `${year}-${month}-${day}`;
// let currentDate = `${dat}-${month}-${year}`;

document.getElementById("dob").max = currentDate;

async function hashPassword(password) {
  let data = new TextEncoder().encode(password);

  let hash = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hash))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

async function validateForm(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let phone = document.getElementById("phone").value;
  let dob = document.getElementById("dob").value;
  let gender = document.querySelector('input[name="gender"]:checked');
  let city = document.getElementById("city").value;
  let checkbox = document.getElementById("terms").checked;

  document.getElementById("nameError").innerText = "";
  document.getElementById("emailError").innerText = "";
  document.getElementById("passwordError").innerText = "";
  document.getElementById("phoneError").innerText = "";
  document.getElementById("dobError").innerText = "";
  document.getElementById("genderError").innerText = "";
  document.getElementById("cityError").innerText = "";
  document.getElementById("checkboxError").innerText = "";

  let isValid = true;

  if (name.trim() === "") {
    document.getElementById("nameError").innerText = "Please enter your name";

    isValid = false;
  }

  if (email.trim() === "") {
    document.getElementById("emailError").innerText = "Please enter your email";

    isValid = false;
  } else if (!email.includes("@") || !email.includes(".")) {
    document.getElementById("emailError").innerText =
      "Please enter a valid email";

    isValid = false;
  }

  if (password.length < 6) {
    document.getElementById("passwordError").innerText =
      "Password must be at least 6 characters";

    isValid = false;
  }

  if (phone.trim() === "") {
    document.getElementById("phoneError").innerText =
      "Please enter your phone number";

    isValid = false;
  } else if (!/^[6-9][0-9]{9}$/.test(phone)) {
    document.getElementById("phoneError").innerText =
      "Please enter a valid phone number";

    isValid = false;
  }

  if (dob === "") {
    document.getElementById("dobError").innerText =
      "Please select your date of birth";

    isValid = false;
  } else if (dob > currentDate) {
    document.getElementById("dobError").innerText =
      "Date of birth cannot be in the future";

    isValid = false;
  }

  if (gender === null) {
    document.getElementById("genderError").innerText =
      "Please select your gender";

    isValid = false;
  }

  if (city === "") {
    document.getElementById("cityError").innerText = "Please select your city";

    isValid = false;
  }

  if (checkbox === false) {
    document.getElementById("checkboxError").innerText =
      "Please accept terms and conditions";

    isValid = false;
  }

  if (isValid === true) {
    let users = JSON.parse(localStorage.getItem("users")) || [];

    let existingUser = users.find(
      (user) => user.email.trim().toLowerCase() === email.trim().toLowerCase(),
    );

    if (existingUser) {
      document.getElementById("emailError").innerText =
        "Email is already registered";

      return;
    }

    let userData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      passwordHash: await hashPassword(password),
      phone: phone,
      dob: dob,
      gender: gender.value,
      city: city,
      terms: checkbox,
    };

    users.push(userData);

    localStorage.setItem("users", JSON.stringify(users));

    alert("User Registered Successfully");

    document.getElementById("registrationForm").reset();

    window.location.href = "index.html";
  }
}
