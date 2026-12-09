
const form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value;

    const message = document.getElementById("message");

    if (!name || !email || !phone || !course) {
        message.style.color = "red";
        message.innerText = "Please fill in all fields.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        message.style.color = "red";
        message.innerText = "Please enter a valid email.";
        return;
    }

    if (!/^\d{10}$/.test(phone)) {
        message.style.color = "red";
        message.innerText = "Enter a valid 10-digit phone number.";
        return;
    }

    const table = document.getElementById("studentList");
    const row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = email;
    row.insertCell(2).innerText = phone;
    row.insertCell(3).innerText = course;

    message.style.color = "green";
    message.innerText = "Registration successful!";

    form.reset();
});
