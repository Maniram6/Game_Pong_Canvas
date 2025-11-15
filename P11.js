const canvas = document.querySelector("canvas");
canvas.width = innerWidth;
canvas.height = innerHeight;
const c = canvas.getContext("2d");

// For logo declarations>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

let GameLevel = -100;

// Logo Intro_______________________________________________________________________________________________

// For Two M's   >>>>>>>>>>>>>>>>>
c.lineWidth = 80;
c.strokeStyle = " #336699";
c.beginPath();
c.moveTo(563, 329);
c.lineTo(563, 171);
c.lineTo(623, 250);
c.lineTo(683, 171);
c.lineTo(743, 250);
c.lineTo(803, 171);
c.lineTo(803, 329);
c.moveTo(683, 171);
c.lineTo(683, 329);
c.stroke();
c.closePath();

// For R  >>>>>>>>>>>>>>>>>>>>>>>

c.lineWidth = 1;
c.strokeStyle = "red";
c.beginPath();
c.fillStyle = "red";
c.rect(663, 191, 10, 54);

c.moveTo(673, 212);
c.lineTo(703, 245);
c.lineTo(693, 245);
c.lineTo(673, 225);

c.ellipse(673, 204.5, 30, 13.5, 0, (3 * Math.PI) / 2, Math.PI / 2, false);
c.fill();
c.stroke();
c.closePath();

c.beginPath();
c.strokeStyle = "#336699";
c.fillStyle = "#336699";
c.ellipse(673, 204.5, 15, 5, 0, (3 * Math.PI) / 2, Math.PI / 2, false);
c.lineTo(673, 204.5);
c.fill();
c.stroke();

c.beginPath();
c.font = "30px arial";
c.strokeStyle = "red";
c.fillStyle = "red";
c.textAlign = "center";
c.fillText("MMR Games", 683, 380, 240);
c.fill();
c.stroke();

setTimeout(() => {
  c.clearRect(0, 0, innerWidth, innerHeight);
  GameLevel = -2;
  setTimeout(() => {
    GameLevel = -1;
    HomePage();
  }, 2500);
}, 4000);

// Presenting Game(MMR Games Presents)   >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
function gamePresents() {
  requestAnimationFrame(gamePresents);

  if (GameLevel === -2) {
    c.beginPath();
    c.strokeStyle = "White";
    c.fillStyle = "white";
    c.textAlign = "center";
    c.font = "69 bad script";
    c.fillText("MMR Games Presents...", 329, 329);
    c.fill();
    c.stroke();
  }
}
gamePresents();

// For Home Page animation      >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function HomePage() {
  let Yjump = innerHeight / 2 + 24;
  let Yvelocity = 1.5;
  function jumpAnimate() {
    c.clearRect(0, 0, innerHeight, innerWidth);

    c.beginPath();
    c.fillStyle = "darkcyan";
    c.ellipse(
      innerWidth / 2,
      innerHeight / 2,
      innerWidth / 4,
      innerHeight / 4,
      0,
      0,
      2 * Math.PI
    );
    c.fill();
    c.stroke();
    c.closePath();
    if (GameLevel === -1) {
      requestAnimationFrame(jumpAnimate);

      c.beginPath();
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "red";
      c.font = "normal 600 40px monospace";
      c.fillText(
        "Welcome to TimePass Game",
        innerWidth / 2,
        innerHeight / 2 - 69,
        innerWidth / 2
      );
      c.fill();
      c.closePath();

      c.beginPath();
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillStyle = "White";
      c.font = "normal 600 30px monospace";
      c.fillText(
        "Press Enter to Start Game",
        innerWidth / 2,
        Yjump,
        innerWidth / 2
      );
      c.fill();
      c.closePath();

      if (
        Yjump >= (2 * innerHeight) / 3 - 40 ||
        Yjump <= innerHeight / 2 + 23
      ) {
        Yvelocity = -Yvelocity;
      }
      Yjump += Yvelocity;
    }
  }
  jumpAnimate();
}

// For Game Style Selection       >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

function GameStyleSelection() {
  if (GameLevel === 0) {
    requestAnimationFrame(GameStyleSelection);
    c.clearRect(0, 0, innerWidth, innerHeight);

    c.beginPath();
    c.fillStyle = "darkcyan";
    c.fillRect(
      innerWidth / 4,
      innerHeight / 4,
      innerWidth / 2,
      innerHeight / 2
    );
    c.fill();

    c.closePath();

    document.getElementById("GameStyle").style.visibility = "visible";
  }
}
function Handler() {
  if (document.getElementById("SelectOptions").value === "time") {
    document.getElementById("ForTime").setAttribute("required");
    document.getElementById("ForTime").style.visibility = "visible";
    document.getElementById("ForTarget").style.visibility = "hidden";
  }
  if (document.getElementById("SelectOptions").value === "score") {
    document.getElementById("ForTarget").setAttribute("required");

    document.getElementById("ForTime").style.visibility = "hidden";
    document.getElementById("ForTarget").style.visibility = "visible";
  }
}

// For Game Starting     >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
let targetScore = 0;

function GameOn() {
  document.getElementById("GameStyle").style.visibility = "hidden";
  document.getElementById("ForTime").style.visibility = "hidden";
  document.getElementById("ForTarget").style.visibility = "hidden";

  targetScore = document.getElementById("ForTarget").value;
  GameLevel = 1;
  ballGenerating();
  animate();
}

// All Functions which are Created  >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Drawing Players

function playersDraw(x, y, width, height, color) {
  c.beginPath();
  c.fillStyle = color;
  c.fillRect(x, y, width, height);
  c.fill();
  c.stroke();
  c.closePath();
}

// Drawing Balls

function ballsDraw(x, y, r, color) {
  c.beginPath();
  c.fillStyle = color;
  c.arc(x, y, r, 0, 2 * Math.PI);
  c.fill();
  c.stroke();
  c.closePath();
}

// Ball and Players collision

let DistX1 = 0;
let DistY1 = 0;
let DistX2 = 0;
let DistY2 = 0;

function collisionDetect1(x1, y1) {
  if (Math.sqrt(x1 * x1 + y1 * y1) < ballRadius && player1Movement != "") {
    ballXVelocity = -ballXVelocity + bounceSpeed;
  }
  if (Math.sqrt(x1 * x1 + y1 * y1) < ballRadius && player1Movement === "") {
    ballXVelocity = -ballXVelocity;
  }
}

function collisionDetect2(x2, y2) {
  if (Math.sqrt(x2 * x2 + y2 * y2) < ballRadius && player2Movement != "") {
    ballXVelocity = -ballXVelocity - bounceSpeed;
  }
  if (Math.sqrt(x2 * x2 + y2 * y2) < ballRadius && player2Movement === "") {
    ballXVelocity = -ballXVelocity;
  }
}

// For score updating and displaying

function scoreDisplay(name, score, a) {
  c.beginPath();
  c.textAlign = "center";
  c.textBaseline = "hanging";

  c.font = "normal 500 35px arial";
  c.fillText(
    name + " " + ":" + " " + score,
    a * (innerWidth / 4),
    10,
    innerWidth / 2
  );
  c.closePath();
}
// Game features and declarations    >>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// Common Game features

let numOfBalls = 1;
let bounceSpeed = 1;
let player1Name = "player1";
let player1Score = 0;
let player2Name = "player2";
let player2Score = 0;

// Ball declarations

const ballColor = "white";
let ballFixedXPosition = innerWidth / 2;
let ballXPosition = [];
let ballYPosition = [];
const startXDirection = [-3, 3];
const startYDirection = [-2, +2];
let ballXVelocity = 0;
let ballYVelocity = 0;

function ballGenerating() {
  for (let i = 0; i < numOfBalls; i++) {
    ballXPosition[i] = ballFixedXPosition;
    ballYPosition[i] = (i + 1) * (innerHeight / (numOfBalls + 1));
  }
  ballXVelocity =
    startXDirection[Math.round(Math.random() * (startXDirection.length - 1))];
  ballYVelocity =
    startYDirection[Math.round(Math.random() * (startYDirection.length - 1))];
}
ballGenerating();

let ballRadius = 11;

// Player1 declaration
const player1Color = "red";
let player1Width = 30;
let player1Height = 100;
let player1XPosition = 10;
let player1YPosition = innerHeight / 2 - player1Height / 2;

let player1Speed = 5;
let player1Movement = 0;

// Player2 declaration
const player2Color = "blue";
let player2Width = 30;
let player2Height = 100;
let player2XPosition = innerWidth - player2Width - 10;
let player2YPosition = innerHeight / 2 - player2Height / 2;
let player2Speed = 5;
let player2Movement = 0;

// For drawing and updating

function MainGame() {
  this.draw = () => {
    // Player1 Drawing

    playersDraw(
      player1XPosition,
      player1YPosition,
      player1Width,
      player1Height,
      player1Color
    );

    // Player2 Drawing

    playersDraw(
      player2XPosition,
      player2YPosition,
      player2Width,
      player2Height,
      player2Color
    );

    // Ball drawing

    for (let i = 0; i < numOfBalls; i++) {
      ballsDraw(ballXPosition[i], ballYPosition[i], ballRadius, ballColor);
    }

    // For Score display

    scoreDisplay(player1Name, player1Score, 1);
    scoreDisplay(player2Name, player2Score, 3);

    // For target Score display
    c.beginPath();
    c.textAlign = "center";
    c.textBaseline = "hanging";
    c.font = "normal 500 29px monoscope";
    c.fillText(
      "Target Score is " + targetScore,
      innerWidth / 2,
      10,
      innerWidth / 2
    );
    c.closePath();

    this.update();
  };
  this.update = () => {
    // For players movement
    if (player1Movement === "up") {
      player1YPosition -= player1Speed;
    }
    if (player1Movement === "down") {
      player1YPosition += player1Speed;
    }
    if (player2Movement === "up") {
      player2YPosition -= player2Speed;
    }
    if (player2Movement === "down") {
      player2YPosition += player2Speed;
    }

    // For players border detection
    if (player1YPosition > innerHeight - 5 - player1Height) {
      player1YPosition = innerHeight - 5 - player1Height;
    }
    if (player1YPosition < 5) {
      player1YPosition = 5;
    }
    if (player2YPosition > innerHeight - 5 - player2Height) {
      player2YPosition = innerHeight - 5 - player2Height;
    }
    if (player2YPosition < 5) {
      player2YPosition = 5;
    }

    // For Ball and borders detection

    for (let i = 0; i < numOfBalls; i++) {
      if (
        ballYPosition - ballRadius < 0 ||
        ballYPosition + ballRadius > innerHeight
      ) {
        ballYVelocity = -ballYVelocity;
      }
    }

    //    For Ball and Player1 detection

    for (let i = 0; i < numOfBalls; i++) {
      if (ballXPosition[i] > player1XPosition + player1Width) {
        DistX1 = ballXPosition[i] - (player1XPosition + player1Width);
      } else if (ballXPosition[i] < player1XPosition) {
        // alert("player2scored");
        if (ballXPosition[i] < -30) {
          player2Score++;
          scoreDisplay(player1Name, player1Score, 1);

          if (player2Score === targetScore) {
            alert(player2Name + " won");
          } else {
            ballGenerating();
          }
        }
      }
      if (ballYPosition[i] > player1YPosition + player1Height) {
        DistY1 = ballYPosition[i] - (player1YPosition + player1Height);
      } else if (ballYPosition[i] < player1YPosition) {
        DistY1 = player1YPosition - ballYPosition[i];
      }
      collisionDetect1(DistX1, DistY1);
    }

    //    For Ball and Player2 detection

    for (let i = 0; i < numOfBalls; i++) {
      if (ballXPosition[i] > player2XPosition + player2Width) {
        // alert("player1scored");
        if (ballXPosition[i] > innerWidth + 30) {
          player1Score++;
          scoreDisplay(player2Name, player2Score, 3);

          if (player1Score === targetScore) {
            alert(player1Name + " won");
          } else {
            ballGenerating();
          }
        }
      } else if (ballXPosition[i] < player2XPosition) {
        DistX2 = player2XPosition - ballXPosition[i];
      }
      if (ballYPosition[i] > player2YPosition + player2Height) {
        DistY2 = ballYPosition[i] - (player2YPosition + player2Height);
      } else if (ballYPosition[i] < player2YPosition) {
        DistY2 = player2YPosition - ballYPosition[i];
      }
      collisionDetect2(DistX2, DistY2);
    }

    for (let i = 0; i < numOfBalls; i++) {
      ballXPosition[i] += ballXVelocity;

      ballYPosition[i] += ballYVelocity;
    }
  };
}

// For animation and starting the Game

function animate() {
  requestAnimationFrame(animate);
  c.clearRect(0, 0, innerWidth, innerHeight);

  ballGenerating();

  new MainGame().draw();
}
// animate();

// Players Controller

addEventListener("keydown", (e) => {
  if (e.key === "w" || e.key === "W") {
    player1Movement = "up";
  }
  if (e.key === "s" || e.key === "S") {
    player1Movement = "down";
  }
  if (e.key === "ArrowUp") {
    player2Movement = "up";
  }
  if (e.key === "ArrowDown") {
    player2Movement = "down";
  }
  if (e.key === "Enter" && GameLevel === -1) {
    GameLevel = 0;
    GameStyleSelection();
  }
});

addEventListener("keyup", (e) => {
  if (e.key === "w" || e.key === "W") {
    player1Movement = "";
  }
  if (e.key === "s" || e.key === "S") {
    player1Movement = "";
  }
  if (e.key === "ArrowUp") {
    player2Movement = "";
  }
  if (e.key === "ArrowDown") {
    player2Movement = "";
  }
});
