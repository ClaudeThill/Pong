let p1 = 80;
let p2 = 200;
let key = {};
let ball = { x: 430, y: 240, speedX: 3, speedY: 3 };
let ballSpeed = 3;
let score1 = 0; // links
let score2 = 0; // rechts
let serveTo = 1; // 1 = links, 2 = rechts
let gameOver = false; // Spielstatus

const paddleSound = new Audio("sounds/paddle.mp3");
const music = document.getElementById("bgMusic"); // Audio-Element
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const winnerDiv = document.getElementById("winner");
const restartBtn = document.getElementById("restartBtn");




document.addEventListener("keydown", (e) => (key[e.keyCode] = true));
document.addEventListener("keyup", (e) => (key[e.keyCode] = false));

// Button Event für Neustart
restartBtn.addEventListener("click", () => {
  score1 = 0;
  score2 = 0;
  gameOver = false;
  winnerDiv.textContent = "Sieg bei 11 Pkt. und 2 Pkt. Differenz";
  resetBall();

  music.pause();
  music.currentTime = 0;
  music.play();
});

draw();
setInterval(loop, 1000 / 60);

function draw() {
  // Hintergrund
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, 860, 480);

  // gestrichelte Mittellinie
  ctx.fillStyle = "white";
  for (let i = 0; i < 480; i += 30) {
    ctx.fillRect(430 - 2, i, 4, 20);
  }

  // Paddles
  ctx.fillRect(10, p1, 10, 80);
  ctx.fillRect(840, p2, 10, 80);

  // Ball
  ctx.fillRect(ball.x, ball.y, 10, 10);

  // Score anzeigen
  ctx.font = "30px Arial";
  ctx.fillText(score1, 150, 470); // links
  ctx.fillText(score2, 570, 470); // rechts

  requestAnimationFrame(draw);
}

function loop() {
  if (gameOver) return; // Spiel stoppen, wenn jemand gewonnen hat

  // Paddle-Steuerung
  if (key[87]) p1 -= 5; // W
  if (key[83]) p1 += 5; // S
  if (key[80]) p2 -= 5; // P
  if (key[76]) p2 += 5; // L

  // Paddle-Begrenzung
  p1 = Math.max(0, Math.min(480 - 80, p1));
  p2 = Math.max(0, Math.min(480 - 80, p2));

  // Ballbewegung
  ball.x += ball.speedX;
  ball.y += ball.speedY;

  // Kollision mit Paddles
  if (ball.x < 20 && ball.speedX < 0) {
    if (ball.y > p1 && ball.y < p1 + 80) {
      ball.speedX = -ball.speedX;
      ball.speedY = (ball.y - p1 - 40) * 0.1;
      paddleSound.currentTime = 0;
      paddleSound.play();
    }
  }

  if (ball.x > 830 && ball.speedX > 0) {
    if (ball.y > p2 && ball.y < p2 + 80) {
      ball.speedX = -ball.speedX;
      ball.speedY = (ball.y - p2 - 40) * 0.1;
      paddleSound.currentTime = 0;
      paddleSound.play();          
    }
  }

  // Kollision oben/unten
  if (ball.y < 0 || ball.y > 470) {
    ball.speedY = -ball.speedY;
    paddleSound.currentTime = 0;
    paddleSound.play();
  }

  // Punktlogik: Ball außerhalb → Punkt für Gegner + Reset + Wechsel Aufschlag
  if (ball.x < 0) {
    score2++;           // Punkt für Spieler 2
    serveTo = 2;        // Punktgewinner ist Spieler 2
    resetBall();
  }
  if (ball.x > 860) {
    score1++;           // Punkt für Spieler 1
    serveTo = 1;        // Punktgewinner ist Spieler 1
    resetBall();
  }

  // Gewinner prüfen nach Ping-Pong Regeln
if (score1 >= 11 && score1 - score2 >= 2) {
  gameOver = true;
  showWinner(1, score1);
} 
else if (score2 >= 11 && score2 - score1 >= 2) {
  gameOver = true;
  showWinner(2, score2);
}
}

function resetBall() {
  ball.x = 430;    
  ball.y = 240;    
  ball.speedY = 0; 

  if (serveTo === 1) {          // Wenn Punkt   Spieler 1
    ball.speedX = -ballSpeed;   // dann Ball  → Richtung Spieler 1 + neue Speed
    }
  if (serveTo === 2) {          // Wenn Punkt   Spieler 2
    ball.speedX = ballSpeed;    // Ball  → Richtung Spieler 2 + neue Speed
    }
else {                          // Sonst
    ball.speedX = -2;           // Ball  → Richtung Spieler 2
    }
}

function showWinner(player, score) {
  winnerDiv.style.backgroundColor = "darkgreen"; 
  winnerDiv.style.color ="beige";         
  winnerDiv.style.padding = "5px";     
  winnerDiv.style.textAlign = "center";      
  winnerDiv.textContent = `Spieler ${player} gewinnt!`;
  winnerDiv.style.borderRadius = "6px"
}