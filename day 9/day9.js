// State variables
let seconds = 0;
let minutes = 0;
let hours = 0;
let timerInterval = null; // Stores the setInterval ID to allow stopping

// Get DOM elements
const display = document.getElementById('display');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');
const resetBtn = document.getElementById('reset-btn');

// Helper function to format time (e.g., 5 -> 05)
function formatTime(unit) {
    return unit < 10 ? "0" + unit : unit;
}

// Function to update the time variables and the display
function runTimer() {
    seconds++;

    if (seconds / 60 === 1) {
        seconds = 0;
        minutes++;
        if (minutes / 60 === 1) {
            minutes = 0;
            hours++;
        }
    }

    // Requirement 4: Real-Time Update
    display.textContent = 
        formatTime(hours) + ":" + 
        formatTime(minutes) + ":" + 
        formatTime(seconds);
}

// --- Event Listeners ---

// Requirement 1: Start Timer
startBtn.addEventListener('click', () => {
    if (timerInterval !== null) {
        return; // Prevents running multiple timers
    }
    
    // Start the timer, updating every 1000ms (1 second)
    timerInterval = setInterval(runTimer, 1000);

    // Update button states
    startBtn.disabled = true;
    stopBtn.disabled = false;
    resetBtn.disabled = false;
});

// Requirement 2: Stop Timer (Pause)
stopBtn.addEventListener('click', () => {
    // Stop the interval
    clearInterval(timerInterval);
    timerInterval = null; 

    // Update button states
    startBtn.disabled = false; // Allow restarting
    stopBtn.disabled = true;
    resetBtn.disabled = false; 
});

// Requirement 3: Reset Timer
resetBtn.addEventListener('click', () => {
    // Stop the timer
    clearInterval(timerInterval);
    timerInterval = null;

    // Reset time variables
    seconds = 0;
    minutes = 0;
    hours = 0;

    // Reset the display
    display.textContent = "00:00:00";

    // Update button states
    startBtn.disabled = false;
    stopBtn.disabled = true;
    resetBtn.disabled = true;
});