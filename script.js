// Typing Animation
const typedTextSpan = document.querySelector(".typed-text");
const texts = ["Web Developer", "Designer", "Programmer"]; // Add your roles
let textIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    const currentText = texts[textIndex];
    const colors = [
        'var(--primary-orange)',
        'var(--secondary-orange)',
        'var(--light-orange)'
    ];
    
    if (isDeleting) {
        typedTextSpan.textContent = currentText.substring(0, charIndex-1);
        charIndex--;
    } else {
        typedTextSpan.textContent = currentText.substring(0, charIndex+1);
        charIndex++;
    }

    // Add color change
    typedTextSpan.style.color = colors[textIndex];
    typedTextSpan.style.textShadow = `0 0 10px ${colors[textIndex]}`;

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? 100 : 200);
    }
}

// Start typing animation when page loads
window.onload = () => {
    type();
    
    // Animate skill bars on scroll
    const skillBars = document.querySelectorAll('.skill-progress');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.width = entry.target.innerHTML;
            }
        });
    });
    
    skillBars.forEach(bar => observer.observe(bar));
};

// Mobile Navigation
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Form Validation and Submission
const contactForm = document.getElementById('contact-form');
const successMessage = document.getElementById('success-message');

// Validation patterns
const patterns = {
    name: /^[a-zA-Z\s]{2,30}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    subject: /^.{2,50}$/,
    message: /^[\s\S]{10,500}$/
};

// Error messages
const errorMessages = {
    name: "Name should be 2-30 characters long and contain only letters",
    email: "Please enter a valid email address",
    subject: "Subject should be 2-50 characters long",
    message: "Message should be 10-500 characters long"
};

// Real-time validation
Object.keys(patterns).forEach(field => {
    const input = document.getElementById(field);
    const errorDiv = document.getElementById(`${field}-error`);
    
    if (input && errorDiv) {
        input.addEventListener('input', () => {
            validateField(field, input, errorDiv);
        });
    }
});

function validateField(field, input, errorDiv) {
    if (!patterns[field].test(input.value)) {
        errorDiv.textContent = errorMessages[field];
        errorDiv.style.display = 'block';
        input.style.borderColor = '#ff4444';
        return false;
    } else {
        errorDiv.style.display = 'none';
        input.style.borderColor = 'var(--primary-orange)';
        return true;
    }
}

// Form submission
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Validate all fields
        let isValid = true;
        Object.keys(patterns).forEach(field => {
            const input = document.getElementById(field);
            const errorDiv = document.getElementById(`${field}-error`);
            if (input && errorDiv && !validateField(field, input, errorDiv)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Collect form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        try {
            // Show loading state
            const submitButton = contactForm.querySelector('button[type="submit"]');
            submitButton.disabled = true;
            submitButton.textContent = 'Sending...';

            // Simulate API call (replace with your actual API endpoint)
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            // Show success message
            successMessage.style.display = 'block';
            contactForm.reset();

            // Reset form styles
            Object.keys(patterns).forEach(field => {
                const input = document.getElementById(field);
                if (input) {
                    input.style.borderColor = 'var(--border-light)';
                }
            });

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.style.display = 'none';
            }, 5000);

        } catch (error) {
            console.error('Error:', error);
            alert('Failed to send message. Please try again.');
        } finally {
            // Reset button state
            submitButton.disabled = false;
            submitButton.textContent = 'Send Message';
        }
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
}); 