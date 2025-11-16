// RSVP Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const rsvpForm = document.getElementById('rsvpForm');
    const rsvpSuccess = document.getElementById('rsvpSuccess');
    const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
    const guestsGroup = document.getElementById('guestsGroup');
    const emailInput = document.getElementById('email');
    const nameInput = document.getElementById('name');

    // Show/hide guests field based on attendance
    attendanceRadios.forEach(radio => {
        radio.addEventListener('change', function() {
            if (this.value === 'yes') {
                guestsGroup.style.display = 'block';
                document.getElementById('guests').required = true;
            } else {
                guestsGroup.style.display = 'none';
                document.getElementById('guests').required = false;
            }
        });
    });

    // Email validation
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Get all RSVPs from localStorage
    function getRSVPs() {
        const rsvps = localStorage.getItem('weddingRSVPs');
        return rsvps ? JSON.parse(rsvps) : [];
    }

    // Save RSVP to localStorage
    function saveRSVP(rsvpData) {
        const rsvps = getRSVPs();
        
        // Check if email already exists
        const existingIndex = rsvps.findIndex(r => r.email.toLowerCase() === rsvpData.email.toLowerCase());
        
        if (existingIndex !== -1) {
            // Update existing RSVP
            rsvps[existingIndex] = {
                ...rsvpData,
                updatedAt: new Date().toISOString()
            };
        } else {
            // Add new RSVP
            rsvps.push({
                ...rsvpData,
                submittedAt: new Date().toISOString()
            });
        }
        
        localStorage.setItem('weddingRSVPs', JSON.stringify(rsvps));
    }

    // Handle form submission
    rsvpForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form values
        const email = emailInput.value.trim();
        const name = nameInput.value.trim();
        const attendance = document.querySelector('input[name="attendance"]:checked').value;
        const guests = attendance === 'yes' ? parseInt(document.getElementById('guests').value) || 1 : 0;
        const message = document.getElementById('message').value.trim();

        // Validate email
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            emailInput.focus();
            return;
        }

        // Validate name
        if (name.length < 2) {
            alert('Please enter your full name.');
            nameInput.focus();
            return;
        }

        // Create RSVP object
        const rsvpData = {
            email: email.toLowerCase(),
            name: name,
            attendance: attendance,
            guests: guests,
            message: message
        };

        // Save RSVP
        saveRSVP(rsvpData);

        // Hide form and show success message
        rsvpForm.style.display = 'none';
        rsvpSuccess.style.display = 'block';

        // Scroll to success message
        rsvpSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Reset form (optional - for if they want to submit another)
        // rsvpForm.reset();
    });

    // Smooth scroll for navigation
    document.querySelector('.scroll-indicator').addEventListener('click', function() {
        document.querySelector('.details').scrollIntoView({ behavior: 'smooth' });
    });

    // Add some interactive animations
    const detailCards = document.querySelectorAll('.detail-card');
    detailCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});

// Optional: Admin function to view all RSVPs (for debugging)
// You can call this in the browser console: viewAllRSVPs()
function viewAllRSVPs() {
    const rsvps = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
    console.table(rsvps);
    return rsvps;
}

// Optional: Function to export RSVPs as JSON
function exportRSVPs() {
    const rsvps = JSON.parse(localStorage.getItem('weddingRSVPs') || '[]');
    const dataStr = JSON.stringify(rsvps, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wedding-rsvps.json';
    link.click();
    URL.revokeObjectURL(url);
}
