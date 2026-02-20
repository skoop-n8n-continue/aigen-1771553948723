document.addEventListener('DOMContentLoaded', () => {
    console.log('Hello World App Initialized');
    
    // Add a subtle pulse effect to the greeting
    const greeting = document.getElementById('greeting');
    
    if (greeting) {
        setInterval(() => {
            greeting.style.transition = 'opacity 2s ease-in-out';
            greeting.style.opacity = greeting.style.opacity === '0.8' ? '1' : '0.8';
        }, 2000);
    }
});
