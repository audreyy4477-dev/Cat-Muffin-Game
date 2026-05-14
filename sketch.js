let bg;
let muffin;
let cat;
let sleepyCat;

let catX, catY;
let playerX, playerY;

let muffinX, muffinY;

let score = 0;
let gameOver = false;

let restartButton;

function preload() {
  bg = loadImage("Background.png");
  muffin = loadImage("Muffin.png");
  cat = loadImage("Cat.png");
  sleepyCat = loadImage("SleepyCat.png");
}

function setup() {
  createCanvas(600, 900);

  imageMode(CENTER);
  textAlign(CENTER, CENTER);

  catX = width / 2;
  catY = height - 200;

  spawnMuffin();

  // Create restart button (hidden at start)
  restartButton = createButton("Play Again");
  restartButton.position(width / 2 - 50, height / 2 + 80);
  restartButton.mousePressed(resetGame);
  restartButton.hide();
}

function spawnMuffin() {
  muffinX = random(100, width - 100);
  muffinY = random(100, height - 100);
}

function resetGame() {
  score = 0;
  gameOver = false;

  catX = width / 2;
  catY = height - 200;

  spawnMuffin();

  restartButton.hide();
}

function draw() {

  image(bg, width / 2, height / 2, width, height);

  if (!gameOver) {

    playerX = mouseX;
    playerY = mouseY;

    // Cat chases player
    catX = lerp(catX, playerX, 0.01);
    catY = lerp(catY, playerY, 0.01);

    // Muffin
    image(muffin, muffinX, muffinY, 260, 260);

    // Cat rotation
    let angle = atan2(playerY - catY, playerX - catX);

    push();
    translate(catX, catY);
    rotate(angle - HALF_PI - 0.15);
    image(cat, 0, 0, 420, 420);
    pop();

    // Collect muffin
    let dMuffin = dist(playerX, playerY, muffinX, muffinY);

    if (dMuffin < 120) {
      score++;
      spawnMuffin();
    }

    // Lose condition
    let dCat = dist(catX, catY, playerX, playerY);

    if (dCat < 90) {
      gameOver = true;
      restartButton.show();
    }

    // Score
    fill(0);
    stroke(255);
    strokeWeight(3);
    textSize(28);
    text("Muffins: " + score, width / 2, 40);

  } else {

    image(sleepyCat, catX, catY, 500, 500);

    fill(255);
    stroke(0);
    strokeWeight(3);
    textSize(28);

    text("The Cat Ate Your Muffins! You Lose :(", width / 2, 80);
    text("Muffins Collected: " + score, width / 2, 120);
  }
}