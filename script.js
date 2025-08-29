// Simple contact form handling
document.getElementById("contactForm").addEventListener("submit", function(event) {
  event.preventDefault();
  
  // Grab form values
  let name = this.querySelector("input[type='text']").value;
  let email = this.querySelector("input[type='email']").value;
  let message = this.querySelector("textarea").value;

  // Simple feedback
  alert(`Thank you, ${name}! Your message has been sent.`);

  // Clear form
  this.reset();
});