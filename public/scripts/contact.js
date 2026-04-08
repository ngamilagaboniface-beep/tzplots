// Contact form handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    const formSuccess = document.getElementById('contact-form-success');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission
        
        // Get form data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Log the data (in a real app, you'd send this to your server)
        console.log('Contact form data:', data);
        
        // Show success message
        form.style.display = 'none';
        formSuccess.style.display = 'block';
        
        // Reset form
        form.reset();
    });
});

// Map loading function (placeholder)
function loadMap() {
    alert('In a real implementation, this would load an interactive Google Map showing our location at Mbezi Luis, Goba Rd, Dar es Salaam');
}