// Save as js/login.js
document.addEventListener('DOMContentLoaded', () => {

    const adminForm = document.getElementById('admin-login-form');
    const adminStatus = document.getElementById('admin-status');
    
    const studentForm = document.getElementById('student-login-form');
    const studentStatus = document.getElementById('student-status');

    adminForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('admin-email').value;
        const password = document.getElementById('admin-pass').value;

        const data = {
            email: email,
            password: password,
            type: 'admin'
        };

        try {
            const response = await fetch('http://localhost:8080/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                adminStatus.innerHTML = `<div classclass="status-message status-success">${result.message}</div>`;
                // Store a "session" token to prove we are logged in
                sessionStorage.setItem('userType', 'admin');
                // Redirect to the admin page
                window.location.href = 'admin.html';
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            adminStatus.innerHTML = `<div class="status-message status-error">${error.message}</div>`;
        }
    });
    
    // Note: The student login is just a demo.
    // A real one would check a password, not just if the email exists.
    studentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('student-email').value;
        
        const data = {
            email: email,
            password: 'N/A', // Password isn't checked in this demo
            type: 'student'
        };
        
        try {
            const response = await fetch('http://localhost:8080/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            const result = await response.json();
            
            if (response.ok) {
                studentStatus.innerHTML = `<div class="status-message status-success">${result.message}</div>`;
                sessionStorage.setItem('userType', 'student');
                // Redirect to homepage
                window.location.href = 'index.html';
            } else {
                throw new Error(result.error);
            }
        } catch (error) {
            studentStatus.innerHTML = `<div class="status-message status-error">${error.message}</div>`;
        }
    });
});