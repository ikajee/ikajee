const messages = [
    "I love you and miss you",
    "You are my everything",
    "Thinking of you always",
    "Can't wait to see you",
    "My heart is yours"
];

let currentIndex = 0;
const messageElement = document.getElementById('message');

function changeMessage() {
    currentIndex = (currentIndex + 1) % messages.length;
    messageElement.textContent = messages[currentIndex];
    messageElement.style.animation = 'none';
    setTimeout(() => {
        messageElement.style.animation = 'fadeIn 1s ease-in';
    }, 10);
}

messageElement.addEventListener('click', changeMessage);

// Auto change every 5 seconds
setInterval(changeMessage, 5000);