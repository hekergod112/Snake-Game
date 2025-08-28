let canvas, ctx;
let box = 20;
let snake, food, score, direction, game;
let speed = 150;
let bgMusic = document.getElementById("bgMusic");
let eatSound = document.getElementById("eatSound");
let gameOverSound = document.getElementById("gameOverSound");

let snakeImg = new Image();
snakeImg.src = "assets/snake.png";

let foodImg = new Image();
foodImg.src = "assets/food.png";

let bgImg = new Image();
bgImg.src = "assets/bg.png";

function checkPassword() {
  let input = document.getElementById("passwordInput").value;
  if (input === "HEKERGOD") {
    document.getElementById("passwordScreen").style.display = "none";
    document.getElementById("difficultyScreen").style.display = "block";
  } else {
    document.getElementById("errorMsg").innerText = "Incorrect";
  }
}

function startGame(level) {
  if (level === "easy") speed = 200;
  if (level === "medium") speed = 120;
  if (level === "hard") speed = 80;

  document.getElementById("difficultyScreen").style.display = "none";
  document.getElementById("gameScreen").style.display = "flex";
  document.getElementById("gameOverScreen").style.display = "none";

  canvas = document.getElementById("gameCanvas");
  ctx = canvas.getContext("2d");
  snake = [{x: 9 * box, y: 10 * box}];
  food = {
    x: Math.floor(Math.random() * 25) * box,
    y: Math.floor(Math.random() * 25) * box
  };
  score = 0;
  document.getElementById("score").innerText = score;
  direction = null;

  bgMusic.play();
  clearInterval(game);
  game = setInterval(draw, speed);
}

document.addEventListener("keydown", directionControl);

function directionControl(e) {
  if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
  if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
  if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
  if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
}

function draw() {
  ctx.drawImage(bgImg, 0, 0, canvas.width, canvas.height);

  for (let i = 0; i < snake.length; i++) {
    ctx.drawImage(snakeImg, snake[i].x, snake[i].y, box, box);
  }

  ctx.drawImage(foodImg, food.x, food.y, box, box);

  let snakeX = snake[0].x;
  let snakeY = snake[0].y;

  if (direction === "LEFT") snakeX -= box;
  if (direction === "UP") snakeY -= box;
  if (direction === "RIGHT") snakeX += box;
  if (direction === "DOWN") snakeY += box;

  if (snakeX >= canvas.width) snakeX = 0;
  if (snakeX < 0) snakeX = canvas.width - box;
  if (snakeY >= canvas.height) snakeY = 0;
  if (snakeY < 0) snakeY = canvas.height - box;

  if (snakeX === food.x && snakeY === food.y) {
    score++;
    document.getElementById("score").innerText = score;
    eatSound.play();
    food = {
      x: Math.floor(Math.random() * 25) * box,
      y: Math.floor(Math.random() * 25) * box
    };
  } else {
    snake.pop();
  }

  let newHead = {x: snakeX, y: snakeY};

  for (let i = 0; i < snake.length; i++) {
    if (snake[i].x === newHead.x && snake[i].y === newHead.y) {
      bgMusic.pause();
      gameOverSound.play();
      clearInterval(game);

      document.getElementById("gameScreen").style.display = "none";
      document.getElementById("gameOverScreen").style.display = "block";
      document.getElementById("finalScore").innerText = score;
    }
  }

  snake.unshift(newHead);
}

function restartGame() {
  document.getElementById("gameOverScreen").style.display = "none";
  document.getElementById("difficultyScreen").style.display = "block";
}