document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('supportForm');
            if (!form) return;

            form.addEventListener('submit', function(e) {
                e.preventDefault();

                const name = document.getElementById('name').value.trim();
                const email = document.getElementById('email').value.trim();
                const subject = document.getElementById('subject').value;
                const message = document.getElementById('message').value.trim();

                // Basic validation
                if (!name || name.length < 2) {
                    alert('Please enter your full name.');
                    return;
                }

                if (!email || !email.includes('@')) {
                    alert('Please enter a valid email address.');
                    return;
                }

                if (!subject) {
                    alert('Please select a subject.');
                    return;
                }

                if (!message || message.length < 10) {
                    alert('Please describe your issue with at least 10 characters.');
                    return;
                }

                // Simulate sending
                const btn = form.querySelector('.btn-submit');
                const originalText = btn.textContent;
                btn.textContent = 'Sending...';
                btn.disabled = true;

                setTimeout(function() {
                    alert('✅ Thank you! Your message has been sent. We\'ll respond within 24 hours.');
                    form.reset();
                    btn.textContent = originalText;
                    btn.disabled = false;
                }, 1500);
            });
        });