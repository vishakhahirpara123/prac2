document.addEventListener('DOMContentLoaded', () => {
    // Get all the elements from our HTML
    const display = document.getElementById('display');
    const startPauseBtn = document.getElementById('start-pause-btn');
    const lapBtn = document.getElementById('lap-btn');
    const resetBtn = document.getElementById('reset-btn');
    const lapList = document.getElementById('lap-list');

    // Variables to keep track of time and state
    let startTime;
    let elapsedTime = 0;
    let timerInterval;
    let isRunning = false;
    let lapCount = 0;

    // This function formats the time in MM:SS:MS
    function formatTime(time) {
        const milliseconds = Math.floor((time % 1000) / 10);
        const seconds = Math.floor((time / 1000) % 60);
        const minutes = Math.floor((time / (1000 * 60)) % 60);

        // Pad with leading zeros
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');
        const formattedMilliseconds = String(milliseconds).padStart(2, '0');

        return `${formattedMinutes}:${formattedSeconds}:${formattedMilliseconds}`;
    }

    // This function updates the display every 10 milliseconds
    function updateDisplay() {
        const currentTime = Date.now();
        elapsedTime = currentTime - startTime;
        display.textContent = formatTime(elapsedTime);
    }

    // Start/Pause button logic
    startPauseBtn.addEventListener('click', () => {
        if (isRunning) {
            // Pause the stopwatch
            clearInterval(timerInterval);
            isRunning = false;
            startPauseBtn.textContent = 'Start';
            startPauseBtn.style.backgroundColor = '#2ecc71';
        } else {
            // Start the stopwatch
            startTime = Date.now() - elapsedTime;
            timerInterval = setInterval(updateDisplay, 10);
            isRunning = true;
            startPauseBtn.textContent = 'Pause';
            startPauseBtn.style.backgroundColor = '#f1c40f'; // Yellow
        }
    });

    // Lap button logic
    lapBtn.addEventListener('click', () => {
        if (isRunning) {
            lapCount++;
            const lapTime = formatTime(elapsedTime);
            const lapItem = document.createElement('li');
            lapItem.textContent = `Lap ${lapCount}: ${lapTime}`;
            lapList.appendChild(lapItem);
        }
    });

    // Reset button logic
    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        isRunning = false;
        elapsedTime = 0;
        lapCount = 0;
        display.textContent = '00:00:00';
        startPauseBtn.textContent = 'Start';
        startPauseBtn.style.backgroundColor = '#2ecc71';
        lapList.innerHTML = ''; // Clear the lap list
    });
});