document.addEventListener('DOMContentLoaded', function() {
    const yesButton = document.getElementById('yes-button');
    const noButton = document.getElementById('no-button');
    const finalMessage = document.getElementById('final-message');

    yesButton.addEventListener('click', function() {
        finalMessage.innerText = "Yes! 💍 I can't wait to spend forever with you.";
    });

    noButton.addEventListener('click', function() {
        finalMessage.innerText = "I'll kill you.";
    });
});