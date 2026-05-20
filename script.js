
// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Page loaded successfully!');
    
    // Get elements
    const button = document.getElementById('clickMeBtn');
    const messageElement = document.getElementById('message');
    
    // Add click event listener to button
    button.addEventListener('click', function() {
        const messages = [
            'jennella baho bilat',
            'bahog bisong',
            'iloveu',
            'weeeee',
            'sumangil'
        ];
        
        // Select random message
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];
        
        // Display message
        messageElement.textContent = randomMessage;
        
        // Add a little animation effect
        messageElement.style.opacity = '0';
        setTimeout(() => {
            messageElement.style.opacity = '1';
        }, 100);
    });
    
    // Display initial message in console
    console.log('ready!');
    
    // Add hover effect via JavaScript
    button.addEventListener('mouseenter', function() {
        console.log('Mouse entered the button area');
    });
});