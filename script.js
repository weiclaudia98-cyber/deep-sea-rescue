var canvas = document.getElementById("gameCanvas");
var ctx = canvas.getContext("2d");

var diver = {
  x: 50,
  y: 180,
  width: 35,
  height: 35,
  speed: 15
};

var trash = [];
var obstacles = [];

var score = 0;
var lives = 3;
var timeLeft = 30;

var gameRunning = false;
var gameTimer;
var objectTimer;

document.addEventListener("keydown", moveDiver);

function startGame() {
  if (gameRunning) {
    return;
  }

  gameRunning = true;

  document.getElementById("message").textContent =
    "Explore beneath the surface. Collect plastic bottles and avoid jellyfish!";

  gameTimer = setInterval(function() {
    timeLeft--;
    document.getElementById("time").textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  objectTimer = setInterval(function() {
    createObject();
  }, 900);

  updateGame();
}

function resetGame() {
  diver.x = 50;
  diver.y = 180;

  trash = [];
  obstacles = [];

  score = 0;
  lives = 3;
  timeLeft = 30;
  gameRunning = false;

  clearInterval(gameTimer);
  clearInterval(objectTimer);

  document.getElementById("score").textContent = score;
  document.getElementById("lives").textContent = lives;
  document.getElementById("time").textContent = timeLeft;

  document.getElementById("message").textContent =
    "Use arrow keys to move. Collect plastic bottles and avoid jellyfish.";

  drawGame();
}

function moveDiver(event) {
  if (!gameRunning) {
    return;
  }

  if (event.key === "ArrowUp" && diver.y > 0) {
    diver.y -= diver.speed;
  } else if (event.key === "ArrowDown" && diver.y < canvas.height - diver.height) {
    diver.y += diver.speed;
  } else if (event.key === "ArrowLeft" && diver.x > 0) {
    diver.x -= diver.speed;
  } else if (event.key === "ArrowRight" && diver.x < canvas.width - diver.width) {
    diver.x += diver.speed;
  }
}

function createObject() {
  var yPosition = Math.random() * (canvas.height - 40);

  if (Math.random() < 0.65) {
    trash.push({
      x: canvas.width,
      y: yPosition,
      width: 35,
      height: 35
    });
  } else {
    obstacles.push({
      x: canvas.width,
      y: yPosition,
      width: 35,
      height: 35
    });
  }
}

function updateGame() {
  if (!gameRunning) {
    return;
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  moveObjects();
  checkCollisions();
  removeOldObjects();
  drawGame();

  requestAnimationFrame(updateGame);
}

function moveObjects() {
  for (var i = 0; i < trash.length; i++) {
    trash[i].x -= 3;
  }

  for (var j = 0; j < obstacles.length; j++) {
    obstacles[j].x -= 4;
  }
}

function checkCollisions() {
  for (var i = trash.length - 1; i >= 0; i--) {
    if (isColliding(diver, trash[i])) {
      score++;
      trash.splice(i, 1);
      document.getElementById("score").textContent = score;
    }
  }

  for (var j = obstacles.length - 1; j >= 0; j--) {
    if (isColliding(diver, obstacles[j])) {
      lives--;
      obstacles.splice(j, 1);
      document.getElementById("lives").textContent = lives;

      if (lives <= 0) {
        endGame();
      }
    }
  }
}

function removeOldObjects() {
  for (var i = trash.length - 1; i >= 0; i--) {
    if (trash[i].x < -50) {
      trash.splice(i, 1);
    }
  }

  for (var j = obstacles.length - 1; j >= 0; j--) {
    if (obstacles[j].x < -50) {
      obstacles.splice(j, 1);
    }
  }
}

function isColliding(a, b) {
  return (
    a.x < b.x + b.width &&
    a.x + a.width > b.x &&
    a.y < b.y + b.height &&
    a.y + a.height > b.y
  );
}

function drawGame() {
  drawBackground();

  ctx.font = "34px Arial";
  ctx.fillText("🤿", diver.x, diver.y + 32);

  for (var i = 0; i < trash.length; i++) {
    ctx.fillText("🧴", trash[i].x, trash[i].y + 32);
  }

  for (var j = 0; j < obstacles.length; j++) {
    ctx.fillText("🪼", obstacles[j].x, obstacles[j].y + 32);
  }
}

function drawBackground() {
  var oceanGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  oceanGradient.addColorStop(0, "#0077b6");
  oceanGradient.addColorStop(0.5, "#004e89");
  oceanGradient.addColorStop(1, "#001d3d");

  ctx.fillStyle = oceanGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // light surface area
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  ctx.fillRect(0, 0, canvas.width, 45);

  // bubbles
  ctx.font = "20px Arial";
  ctx.fillText("○", 100, 100);
  ctx.fillText("○", 220, 160);
  ctx.fillText("○", 360, 90);
  ctx.fillText("○", 500, 200);
  ctx.fillText("○", 620, 130);

  // ocean floor
  ctx.fillStyle = "#012a4a";
  ctx.fillRect(0, 330, canvas.width, 70);

  ctx.font = "26px Arial";
  ctx.fillText("🌊", 20, 360);
  ctx.fillText("🪸", 120, 365);
  ctx.fillText("🪨", 240, 365);
  ctx.fillText("🪸", 430, 365);
  ctx.fillText("🪨", 570, 365);
}

function endGame() {
  gameRunning = false;

  clearInterval(gameTimer);
  clearInterval(objectTimer);

  document.getElementById("message").textContent =
    "Game Over! Your score is " +
    score +
    ". Beneath the surface, ocean pollution affects marine life and the environment.";
}

drawGame();