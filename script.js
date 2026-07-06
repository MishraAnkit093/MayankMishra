document.addEventListener('DOMContentLoaded', function () {
    const colors = ["#FF5733", "#33FF57", "#3357FF", "#F333FF", "#33FFF5", "#F5FF33"];
    document.querySelector('.theme').addEventListener('click', function () {
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        // Overwriting the entire background property, not just backgroundColor, to kill the CSS gradient.
        document.body.style.background = randomColor;
    });
});

// Image Cycling Logic
const images = ["myPic.jpeg", "myPic2.jpeg", "myPic4.jpeg"];
let currentIndex = 0;
const imgElement = document.getElementById('profile-pic');

setInterval(() => {
    // Fade out
    imgElement.style.opacity = 0;

    // Change source and fade back in after 400ms
    setTimeout(() => {
        currentIndex = (currentIndex + 1) % images.length;
        imgElement.src = images[currentIndex];
        imgElement.style.opacity = 1;
    }, 400);
}, 3500); // Cycles every 3.5 seconds

// Call Button Logic
document.getElementById('call-btn').addEventListener('click', () => {
    // Basic pop-up revealing the number
    alert("Mayank Mishra's Contact Number: \n+91 790-650-8575");
});

// Exit Intent Logic (Read the warning above)
let exitTriggered = false;

window.addEventListener('beforeunload', (e) => {
    const msg = "Are you sure that you want to leave this Mayank Mishra's Page ?";
    e.preventDefault();
    e.returnValue = msg;
    return msg;
});