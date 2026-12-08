
// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function (event) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Get Started button message
document.querySelector('.hero .btn').addEventListener('click', function () {
    alert('Welcome to BrightSpace!');
});

document.getElementById('contactBtn').addEventListener('click', function () {
    alert('Thank you for contacting us! We will get back to you soon.');
});
