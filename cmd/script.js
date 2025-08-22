// Hero Button Alert
function showMessage() {
  alert("🚀 Welcome to my professional portfolio website!");
}

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  
  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("⚠️ Please fill in all fields.");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("❌ Invalid email format.");
    return;
  }

  alert("✅ Message sent successfully! (Demo)");
  this.reset();
});
