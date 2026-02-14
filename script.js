let currentPlayer = 1;
const canvas = document.getElementById("heartsCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

for (let i = 0; i < 40; i++) {
    hearts.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 20 + 10,
        speed: Math.random() * 1 + 0.5
    });
}

function drawHearts() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => {
        ctx.font = h.size + "px Arial";
        ctx.fillText("💖", h.x, h.y);
        h.y -= h.speed;
        if (h.y < -20) {
            h.y = canvas.height;
            h.x = Math.random() * canvas.width;
        }
    });
    requestAnimationFrame(drawHearts);
}

drawHearts();

function startGame(player) {
    currentPlayer = player;
    document.getElementById("menu").classList.add("hidden");
    const game = document.getElementById("game");
    game.classList.remove("hidden");
    game.innerHTML = "";

    if (player % 3 === 1) {
        catchHeartsGame();
    } else if (player % 3 === 2) {
        runawayButtonGame();
    } else {
        quizGame();
    }
}

function catchHeartsGame() {
    let score = 0;
    const game = document.getElementById("game");
    game.innerHTML = "<h2>Поймай 5 сердечек 💖</h2><p id='score'>0 / 5</p>";

    const interval = setInterval(() => {
        const heart = document.createElement("div");
        heart.className = "floating-heart";
        heart.innerText = "💖";
        heart.style.left = Math.random() * 70 + "%";
        heart.style.top = Math.random() * 60 + "%";

        heart.onclick = () => {
            heart.remove();
            score++;
            document.getElementById("score").innerText = score + " / 5";
            if (score >= 5) {
                clearInterval(interval);
                showResult();
            }
        };

        game.appendChild(heart);
        setTimeout(() => heart.remove(), 2000);
    }, 700);
}

function runawayButtonGame() {
    const game = document.getElementById("game");
    game.innerHTML = "<h2>Нажми 'Да' 😏</h2>";

    const yes = document.createElement("button");
    yes.innerText = "Да 💖";
    yes.onclick = showResult;

    const no = document.createElement("button");
    no.innerText = "Нет";

    no.onmouseover = () => {
        no.style.position = "absolute";
        no.style.left = Math.random() * 70 + "%";
        no.style.top = Math.random() * 60 + "%";
    };

    game.appendChild(yes);
    game.appendChild(no);
}

function quizGame() {
    const game = document.getElementById("game");
    game.innerHTML = `
        <h2>Любишь валентинки? 💕</h2>
        <button onclick="showResult()">Да</button>
        <button onclick="showResult()">Конечно да</button>
    `;
}

function showResult() {
    document.getElementById("game").classList.add("hidden");
    const result = document.getElementById("result");

    const images = {
        1: "1.jpg",
        2: "2.jpg",
        3: "3.jpg",
        4: "4.jpg",
        5: "5.jpg",
        6: "6.gif",
        7: "7.jpg"
    };

    document.getElementById("resultImage").src = images[currentPlayer];
    result.classList.remove("hidden");
}


function goBack() {
    document.getElementById("result").classList.add("hidden");
    document.getElementById("menu").classList.remove("hidden");
}
