document.addEventListener('DOMContentLoaded', () => {
    
    const display = document.getElementById('display');
    const startPauseBtn = document.getElementById('start-pause-btn');
    const lapBtn = document.getElementById('lap-btn');
    const resetBtn = document.getElementById('reset-btn');
    const lapList = document.getElementById('lap-list');

   
    let startTime;
    let elapsedTime = 0;
    let timerInterval;
    let isRunning = false;
    let lapCount = 0;

    function formatTime(time) {
        const milliseconds = Math.floor((time % 1000) / 10);
        const seconds = Math.floor((time / 1000) % 60);
        const minutes = Math.floor((time / (1000 * 60)) % 60);

       
        const formattedMinutes = String(minutes).padStart(2, '0');
        const formattedSeconds = String(seconds).padStart(2, '0');
        const formattedMilliseconds = String(milliseconds).padStart(2, '0');

        return `${formattedMinutes}:${formattedSeconds}:${formattedMilliseconds}`;
    }

    function updateDisplay() {
        const currentTime = Date.now();
        elapsedTime = currentTime - startTime;
        display.textContent = formatTime(elapsedTime);
    }

    startPauseBtn.addEventListener('click', () => {
        if (isRunning) {
         
            clearInterval(timerInterval);
            isRunning = false;
            startPauseBtn.textContent = 'Start';
            startPauseBtn.style.backgroundColor = '#2ecc71';
        } else {
          
            startTime = Date.now() - elapsedTime;
            timerInterval = setInterval(updateDisplay, 10);
            isRunning = true;
            startPauseBtn.textContent = 'Pause';
            startPauseBtn.style.backgroundColor = '#f1c40f'; // Yellow
        }
    });


    lapBtn.addEventListener('click', () => {
        if (isRunning) {
            lapCount++;
            const lapTime = formatTime(elapsedTime);
            const lapItem = document.createElement('li');
            lapItem.textContent = `Lap ${lapCount}: ${lapTime}`;
            lapList.appendChild(lapItem);
        }
    });

   
    resetBtn.addEventListener('click', () => {
        clearInterval(timerInterval);
        isRunning = false;
        elapsedTime = 0;
        lapCount = 0;
        display.textContent = '00:00:00';
        startPauseBtn.textContent = 'Start';
        startPauseBtn.style.backgroundColor = '#2ecc71';
        lapList.innerHTML = ''; 
    });

});
