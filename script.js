document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("booking-form").addEventListener("submit", function(e) {
  e.preventDefault();
  const data = new FormData(this);
  const message = [
    "Hello, I want to book a service.",
    "Name: " + (data.get("name") || ""),
    "Mobile: " + (data.get("mobile") || ""),
    "Service: " + (data.get("service") || ""),
    "Area/Address: " + (data.get("area") || ""),
    "Problem: " + (data.get("details") || "")
  ].join("\\n");
  window.open("https://wa.me/917000623171?text=" + encodeURIComponent(message), "_blank", "noopener");
});