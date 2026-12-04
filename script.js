
// Portfolio welcome message
console.log("Welcome to Divya's Portfolio!");

// Smooth scrolling for navigation links
document.querySelectorAll('nav a, #home a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
