// Greeting Button
function sayHello() {
  alert("Hello! Welcome to Rufina Sharon C's Portfolio 💜");
}

// Contact Form Handler
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for reaching out, " + document.getElementById("name").value + "!");
      form.reset();
    });
  }
});
