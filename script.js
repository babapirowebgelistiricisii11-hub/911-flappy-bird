let muzikBasladi = false;

document.addEventListener('keydown', () => {
    birdVelocity = jump;

    if (!muzikBasladi) {
        muzik.play();
        muzikBasladi = true;
    }
    const carpmaSesi = new Audio("ses1.mp3");  // çarpma sesicarpmaSesi.play();
oyunBitti();
});
const muzik = new Audio("ses.mp3");  // veya dosya adın neyse
muzik.loop = true;                   // sürekli çalması için
muzik.volume = 0.5;                  // sesi ayarla (0.0 - 1.0)
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 400;
canvas.height = 600;

// Görseller
const arkaPlan = new Image();
arkaPlan.src = "resimler/arka.png";

const boruResmi = new Image();
boruResmi.src = "resimler/boru.png";

const kusResmi = new Image();
kusResmi.src = "resimler/kus.png";

// Kuş ve oyun değişkenleri
let birdY = canvas.height / 2;
let birdVelocity = 0;
let gravity = 0.5;
let jump = -8;
let pipes = [];
let frame = 0;
let score = 0;

// Tuş kontrolü
document.addEventListener('keydown', () => birdVelocity = jump);

// Kuşu çiz
function drawBird() {
    ctx.drawImage(kusResmi, 100, birdY - 20, 40, 40);
}

// Boruları çiz
function drawPipes() {
    pipes.forEach(pipe => {
        // Üst boru
        ctx.drawImage(boruResmi, pipe.x, pipe.top - 320, 50, 320);
        // Alt boru ters
        ctx.save();
        ctx.translate(pipe.x + 25, canvas.height - pipe.bottom + 160);
        ctx.rotate(Math.PI);
        ctx.drawImage(boruResmi, -25, -160, 50, 320);
        ctx.restore();
    });
}

// Boruları güncelle
function updatePipes() {
    if (frame % 90 === 0) {
        let top = Math.random() * 200 + 50;
        let gap = 150;
        pipes.push({ x: canvas.width, top, bottom: canvas.height - top - gap });
    }
    pipes.forEach(pipe => pipe.x -= 2);
    pipes = pipes.filter(pipe => pipe.x + 50 > 0);
}

// Çarpışmayı kontrol et
function detectCollision() {
    for (let pipe of pipes) {
        if (
            100 + 15 > pipe.x && 100 - 15 < pipe.x + 50 &&
            (birdY - 15 < pipe.top || birdY + 15 > canvas.height - pipe.bottom)
        ) {
            alert("Oyun Bitti! Skor: " + score);
            document.location.reload();
        }
    }

    // Zemin ve üst sınır
    if (birdY + 15 > canvas.height || birdY - 15 < 0) {
        alert("Oyun Bitti! Skor: " + score);
        document.location.reload();
    }
}

// Skoru çiz
function drawScore() {
    ctx.fillStyle = "black";
    ctx.font = "24px Arial";
    ctx.fillText("Skor: " + score, 10, 30);
}

// Ana döngü
function loop() {
    // Arka plan
    ctx.drawImage(arkaPlan, 0, 0, canvas.width, canvas.height);
    
    // Kuş ve borular
    drawBird();
    drawPipes();
    drawScore();
    
    // Hareket
    birdVelocity += gravity;
    birdY += birdVelocity;
    updatePipes();
    detectCollision();
    
    frame++;
    score = Math.floor(frame / 90);
    requestAnimationFrame(loop);
}

loop();