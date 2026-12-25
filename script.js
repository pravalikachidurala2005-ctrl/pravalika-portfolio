
// Display a welcome message in the browser console
console.log("Welcome to Pravalika's Portfolio!");

// Highlight the navigation link for the current section
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        console.log("Navigating to: " + this.textContent);
    });
});
