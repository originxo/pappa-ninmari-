// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Booking Form Handling
    const bookingForm = document.getElementById('bookingForm');
    const confirmationMessage = document.getElementById('confirmationMessage');

    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            guests: document.getElementById('guests').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            message: document.getElementById('message').value
        };

        // Validate form
        if (!validateForm(formData)) {
            return;
        }

        // Simulate form submission
        submitBooking(formData);
    });

    function validateForm(data) {
        // Name validation
        if (data.name.trim().length < 2) {
            showError('Namnet måste vara minst 2 tecken långt.');
            return false;
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data.email)) {
            showError('Vänligen ange en giltig e-postadress.');
            return false;
        }

        // Phone validation
        const phoneRegex = /^[\d\s\-+()]{7,}$/;
        if (!phoneRegex.test(data.phone)) {
            showError('Vänligen ange ett giltigt telefonnummer.');
            return false;
        }

        return true;
    }

    function showError(message) {
        confirmationMessage.textContent = message;
        confirmationMessage.className = 'confirmation error';
        confirmationMessage.style.display = 'block';
        confirmationMessage.style.background = '#f8d7da';
        confirmationMessage.style.color = '#721c24';
        confirmationMessage.style.border = '1px solid #f5c6cb';

        // Hide error after 5 seconds
        setTimeout(() => {
            confirmationMessage.style.display = 'none';
        }, 5000);
    }

    function submitBooking(data) {
        // Show loading state
        const submitBtn = document.querySelector('.btn-submit');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Skickar...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            // Success message
            confirmationMessage.innerHTML = `
                <strong>Tack för din bokning, ${data.name}!</strong><br>
                Vi har mottagit din förfrågan för ${data.guests} personer den ${formatDate(data.date)} kl. ${data.time}.<br>
                En bekräftelse kommer att skickas till ${data.email}.
            `;
            confirmationMessage.className = 'confirmation success';
            confirmationMessage.style.display = 'block';

            // Reset form
            bookingForm.reset();

            // Reset button
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;

            // Log form data (in production, this would be sent to a server)
            console.log('Bokningsförfrågan mottagen:', data);

            // Scroll to confirmation message
            confirmationMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 1500);
    }

    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('sv-SE', options);
    }

    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply animation to cards
    document.querySelectorAll('.service-card, .contact-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Header scroll effect
    const header = document.querySelector('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        } else {
            header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        }

        lastScroll = currentScroll;
    });
});