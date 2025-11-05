// Save as js/index.js
document.addEventListener('DOMContentLoaded', () => {
    // Make sure the eventContainer ID matches the new HTML
    const eventContainer = document.getElementById('event-container'); 

    async function fetchEvents() {
        try {
            const response = await fetch('http://localhost:8080/api/events');
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            
            const events = await response.json();
            
            eventContainer.innerHTML = ''; // Clear the "Loading..." text
            
            if (events.length === 0) {
                eventContainer.innerHTML = '<p style="text-align: center; color: #8b949e;">No upcoming events posted yet.</p>';
                return;
            }

            events.forEach(event => {
                const card = document.createElement('article');
                card.className = 'card'; // Reusing the 'card' class for events
                card.innerHTML = `
                    <div class="card-content">
                        <h3>${event.title}</h3>
                        <div class="card-subtitle">Organized by: ${event.club}</div>
                        <p>${event.description}</p>
                    </div>
                    <div class="card-footer">
                        <a href="register.html" class="btn">Register Now</a>
                    </div>
                `;
                eventContainer.appendChild(card);
            });

        } catch (error) {
            console.error('Error fetching events:', error);
            eventContainer.innerHTML = '<p class="status-error" style="text-align: center;">Could not load events. Is the Java server running?</p>';
        }
    }

    fetchEvents();
});