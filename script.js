
const music = document.getElementById("birthdayMusic");
const musicButton = document.getElementById("musicButton");

// Music control
function toggleMusic() {

    if (music.paused) {
        music.play().then(() => {
            musicButton.innerHTML = "⏸ Pause Music";
        }).catch(() => {
            alert("Please add birthday.mp3 to your project folder.");
        });

    } else {
        music.pause();
        musicButton.innerHTML = "🎵 Play Music";
    }
}

// Birthday surprise
function celebrate() {

    document.getElementById("surprise-message").innerHTML =
        "🎉 HAPPY BIRTHDAY DEAR AUNTY! 🎂<br><br>" +
        "May God bless you with endless happiness,<br>" +
        "good health, love and beautiful moments.<br><br>" +
        "You are truly special! ❤️🌹";

    for (let i = 0; i < 60; i++) {
        createHeart();
    }

    if (music.paused) {
        music.play().then(() => {
            musicButton.innerHTML = "⏸ Pause Music";
        }).catch(() => {});
    }
}

// Floating hearts
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    const symbols = ["❤️", "💖", "💕", "🌸", "✨", "🌹", "💗"];

    heart.innerHTML =
        symbols[Math.floor(Math.random() * symbols.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 700);
