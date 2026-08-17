// Simple Form Handling
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        formStatus.textContent = "Thank you! Your message has been sent successfully.";
        contactForm.reset();
        
        setTimeout(() => {
            formStatus.textContent = "";
        }, 4000);
    });
}