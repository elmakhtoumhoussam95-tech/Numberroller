function rollNumber() {
    const display = document.getElementById('number-display');
    const target = Math.floor(Math.random() * 10000); // Random number up to 10,000
    const duration = 2500; // 2.5 seconds
    const startTime = performance.now();
    const startValue = parseInt(display.innerText);

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Cubic Easing Out - starts fast, ends very smooth
        const easeOutCubic = 1 - Math.pow(1 - progress, 3);
        
        const currentValue = Math.floor(easeOutCubic * (target - startValue) + startValue);
        
        // Formatting with commas for better look
        display.innerText = currentValue.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Initial roll on load
window.onload = rollNumber;