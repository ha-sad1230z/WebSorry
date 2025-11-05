const message = document.getElementById("message");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const container = document.querySelector(".container");
// Make no button run away
noBtn.addEventListener("mouseenter", () => {
    const x = Math.random() * window.innerWidth * 0.6;
    const y = Math.random() * window.innerHeight * 0.6;
    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});
// Show apology message when "yes" is clicked
yesBtn.addEventListener("click", () => {
    message.textContent = "Tớ biết lỗi rùi, cậu tha cho tớ nhé. Hẹ hẹ hẹ, cậu rep tin nhắn của tớ đi màaa.";
    noBtn.style.display = "none";
    yesBtn.style.display = "none";
    createHearts();
    startSpamText();
});
function createHearts() {
    setInterval(() => {
        const heart = document.createElement("div");
        heart.textContent = "😊";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "0px";
        heart.style.fontSize = "20px";
        heart.style.opacity = "1";
        heart.style.transform = "translateY(0) scale(1)";
        document.body.appendChild(heart);
        // Force animation correctly
        requestAnimationFrame(() => {
            heart.style.animation = "floatUp 3s linear forwards";
        });
        setTimeout(() => heart.remove(), 4000);
    }, 300);
}
// Text spam floating up
function startSpamText() {
    setInterval(() => {
        const spam = document.createElement("div");
        spam.textContent = "Tớ cin lỗi mà🥺";
        spam.style.position = "fixed";
        spam.style.bottom = "0px";
        spam.style.left = Math.random() * 80 + "vw";
        spam.style.padding = "15px 20px";
        spam.style.borderRadius = "20px";
        spam.style.background = "#ffb6d9";
        spam.style.color = "white";
        spam.style.fontSize = "20px";
        spam.style.opacity = "1";
        spam.style.transform = "translateY(0)";
        document.body.appendChild(spam);
        requestAnimationFrame(() => {
            spam.style.animation = "floatUpText 3s ease-out forwards";
        });
        setTimeout(() => spam.remove(), 4000);
    }, 300);
}
const audio = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");
let playing = false;
audio.volume = 0.3;
audio.play().then(() => {
    playing = true;
}).catch(() => {
    btn.textContent = "▶️";
});
btn.onclick = () => {
    if (!playing) {
        audio.play();
        btn.textContent = "Bật nhạc 🔊";
    } else {
        audio.pause();
        btn.textContent = "Tắt nhạc 🔇";
    }
    playing = !playing;
};