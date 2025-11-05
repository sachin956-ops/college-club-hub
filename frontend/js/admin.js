// Save as js/admin.js
document.addEventListener('DOMContentLoaded', () => {

    // --- Page Security ---
    const userType = sessionStorage.getItem('userType');
    if (userType !== 'admin') {
        // If not an admin, kick them back to the login page
        alert('Access denied. Please log in as an admin.');
        window.location.href = 'login.html';
        return;
    }

    // --- Logout Button ---
    document.getElementById('logout-button').addEventListener('click', () => {
        sessionStorage.removeItem('userType');
        window.location.href = 'index.html';
    });

    // --- Form Handling ---
    const form = document.getElementById('post-event-form');
    const status = document.getElementById('event-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const data = {
            title: document.getElementById('title').value,
            club: document.getElementById('club').value,
            description: document.getElementById('description').value
        };

        try {
            const response = await fetch('http://localhost:8080/api/events', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                status.innerHTML = `<div class="status-message status-success">${result.message}</div>`;
                form.reset();
            } else {
                throw new Error(result.error || 'An unknown error occurred.');
            }
        } catch (error) {
            status.innerHTML = `<div class="status-message status-error">${error.message}</div>`;
        }
    });
});