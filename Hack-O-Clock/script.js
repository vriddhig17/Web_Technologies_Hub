// Registration alert
function register() {
    alert("Registration opens soon!");
}

// Form submission
function submitForm() {
    alert("Thank you for registering!");
}

// Countdown Timer
const eventDate = new Date("April 1, 2026 09:00:00").getTime();

const timer = setInterval(function() {

    const now = new Date().getTime();
    const distance = eventDate - now;

    const days = Math.floor(distance / (1000*60*60*24));
    const hours = Math.floor((distance % (1000*60*60*24)) / (1000*60*60));
    const minutes = Math.floor((distance % (1000*60*60)) / (1000*60));
    const seconds = Math.floor((distance % (1000*60)) / 1000);

    document.getElementById("timer").innerHTML =
        days + "d " + hours + "h " + minutes + "m " + seconds + "s ";

    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("timer").innerHTML = "Hackathon Started!";
    }

}, 1000);