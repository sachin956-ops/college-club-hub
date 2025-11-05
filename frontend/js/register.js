// Save as js/register.js
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registration-form');
    const status = document.getElementById('registration-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get all data from the form
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });

        // Add client-side validation check for mobile if needed
        if (data.mobile && data.mobile.length < 10) {
             status.innerHTML = '<div class="status-message status-error">Please enter a valid mobile number.</div>';
             return;
        }

        try {
            const response = await fetch('http://localhost:8080/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                status.innerHTML = `<div class="status-message status-success">${result.message}</div>`;
                form.reset(); // Clear the form
            } else {
                throw new Error(result.error || 'An unknown error occurred.');
            }
        } catch (error) {
            status.innerHTML = `<div class="status-message status-error">${error.message}</div>`;
        }
    });
});