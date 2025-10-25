 document.addEventListener('DOMContentLoaded', function() {
            const serviceButtons = document.querySelectorAll('.service-btn');
            const galleryItems = document.querySelectorAll('.gallery-item');
            
            serviceButtons.forEach(button => {
                button.addEventListener('click', function() {
                    // Remove active class from all buttons
                    serviceButtons.forEach(btn => btn.classList.remove('active'));
                    
                    // Add active class to clicked button
                    this.classList.add('active');
                    
                    // Get the service type from data attribute
                    const serviceType = this.getAttribute('data-service');
                    
                    // Show/hide gallery items based on service type
                    galleryItems.forEach(item => {
                        if (item.classList.contains(serviceType)) {
                            item.style.display = 'block';
                        } else {
                            item.style.display = 'none';
                        }
                    });
                });
            });
            
            // Contact form submission using FormSubmit (POST)
            const contactForm = document.getElementById('contactForm');
            const successMessage = document.getElementById('successMessage');

            if (contactForm) {
                contactForm.addEventListener('submit', function(e) {
                    e.preventDefault();

                    // Get form values
                    const name = document.getElementById('name').value.trim();
                    const email = document.getElementById('email').value.trim();
                    const phone = document.getElementById('phone').value.trim();
                    const service = document.getElementById('service').value;
                    const message = document.getElementById('message').value.trim();

                    // Basic validation
                    if (!name || !email || !message) {
                        successMessage.textContent = 'Please fill in all required fields.';
                        successMessage.style.backgroundColor = '#fff3cd';
                        successMessage.style.color = '#856404';
                        successMessage.style.display = 'block';
                        setTimeout(() => { successMessage.style.display = 'none'; }, 4000);
                        return;
                    }

                    // Build FormData and POST to FormSubmit
                    const formAction = contactForm.getAttribute('action') || 'https://formsubmit.co/heartsonmamburu@gmail.com';
                    const fd = new FormData(contactForm);
                    // append service-specific subject override
                    fd.set('_subject', `Window Deco Inquiry - ${service}`);
                    fd.set('_captcha', 'false');

                    fetch(formAction, {
                        method: 'POST',
                        body: fd,
                        headers: {
                            // Let browser set Content-Type for FormData
                        }
                    }).then(resp => {
                        if (resp.ok) {
                            successMessage.textContent = 'Message sent. Thank you!';
                            successMessage.style.backgroundColor = '#d4edda';
                            successMessage.style.color = '#155724';
                            successMessage.style.display = 'block';
                            contactForm.reset();
                            setTimeout(() => { successMessage.style.display = 'none'; }, 5000);
                        } else {
                            throw new Error('Failed to send message');
                        }
                    }).catch(err => {
                        successMessage.textContent = 'There was an error sending your message. Please try again later.';
                        successMessage.style.backgroundColor = '#f8d7da';
                        successMessage.style.color = '#721c24';
                        successMessage.style.display = 'block';
                        setTimeout(() => { successMessage.style.display = 'none'; }, 5000);
                    });
                });
            }
             
             // Smooth scrolling for navigation links
            document.querySelectorAll('nav a').forEach(anchor => {
                anchor.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href');
                    const targetElement = document.querySelector(targetId);
                    
                    window.scrollTo({
                        top: targetElement.offsetTop - 80, // Account for fixed header
                        behavior: 'smooth'
                    });
                });
            });
            
            // Header scroll effect
            window.addEventListener('scroll', function() {
                const header = document.querySelector('header');
                if (window.scrollY > 100) {
                    header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
                    header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.15)';
                } else {
                    header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
                    header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
                }
            });
        });