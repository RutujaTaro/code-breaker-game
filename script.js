// Generate random 4-digit code
let code = "";
for (let i = 0; i < 4; i++) {
    code += Math.floor(Math.random() * 10);
}

let attempts = 10;

document.getElementById("guessBtn").addEventListener("click", function() {
    let guess = document.getElementById("guessInput").value;
    let message = document.getElementById("message");
    let history = document.getElementById("history");

    // Validate input
    if (!/^\d{4}$/.test(guess)) {
        message.textContent = "⚠️ Enter exactly 4 digits.";
        message.style.color = "red";
        return;
    }

    attempts--;
    document.getElementById("lives").textContent = attempts;

    // Check guess
    let feedback = "";
    for (let i = 0; i < 4; i++) {
        if (guess[i] === code[i]) {
            feedback += `<span class="correct">${guess[i]}✅</span> `;
        } else if (code.includes(guess[i])) {
            feedback += `<span class="wrong-place">${guess[i]}🔄</span> `;
        } else {
            feedback += `<span class="not-in">${guess[i]}❌</span> `;
        }
    }

    history.innerHTML += `<p>${guess} → ${feedback}</p>`;

    if (guess === code) {
        message.textContent = `🎉 Correct! The code was ${code}`;
        message.style.color = "green";
        document.getElementById("guessBtn").disabled = true;
    } else if (attempts === 0) {
        message.textContent = `💀 Game Over! The code was ${code}`;
        message.style.color = "red";
        document.getElementById("guessBtn").disabled = true;
    } else {
        message.textContent = "❓ Keep guessing!";
        message.style.color = "blue";
    }

    document.getElementById("guessInput").value = "";
});

