// Sell property form handling
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('sell-property-form');
    const formSuccess = document.getElementById('form-success');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Prevent actual form submission
        
        // In a real implementation, you would send this data to your backend/API
        // For now, we'll just show a success message
        
        // Get form data
        const formData = new FormData(form);
        const data = {};
        formData.forEach((value, key) => {
            data[key] = value;
        });
        
        // Log the data (in a real app, you'd send this to your server)
        console.log('Property submission data:', data);
        
        // Show success message
        form.style.display = 'none';
        formSuccess.style.display = 'block';
        
        // Reset form
        form.reset();
    });
});