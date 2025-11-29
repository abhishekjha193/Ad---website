const box = document.querySelector('.box');

document.addEventListener("mousemove", function(e){
    box.style.setProperty("--x", e.clientX + "px");
    box.style.setProperty("--y", e.clientY + "px");
});

// TEXT EFFECT
const h = document.querySelector(".h");
const originalText = h.innerText;

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
let iteration = 0;

const interval = setInterval(() => {
    const str = originalText
        .split("")
        .map((char, index) => {
            // Jo characters fix ho chuke, unko waise hi rehne do
            if (index < iteration) return char;

            // Space ko random mat banao, space hi rakho
            if (char === " ") return " ";

            // Baaki random letters
            return letters[Math.floor(Math.random() * letters.length)];
        })
        .join("");

    h.innerText = str;
    iteration += 0.2;

    // Jab pura text lock ho jaye, interval band karo
    if (iteration >= originalText.length) {
        clearInterval(interval);
        h.innerText = originalText; // final safe restore
    }
}, 30);
