const board = document.querySelector(".board");
const scoreElement = document.querySelector("#score");
const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(board.clientWidth / blockWidth);
const rows = Math.floor(board.clientHeight / blockHeight);

const blocks = {};
const snake = [{x:3,y:3},{x:2,y:3},{x:1,y:3}];
let direction = "right";
let nextDirection = "right";
let score = 0;
let food;

const moves = {
    left:  {x:-1, y:0},
    right: {x:1,  y:0},
    up:    {x:0,  y:-1},
    down:  {x:0,  y:1}
};
const opposite = {left:"right", right:"left", up:"down", down:"up"};

for(let row=0; row<rows; row++){
    for(let col=0; col<cols; col++){
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${row}-${col}`] = block;
    }
}

function render(){
    snake.forEach(segment=>{
        blocks[`${segment.y}-${segment.x}`].classList.add("fill");
    });
}

function placeFood(){
    do{
        food = {
            x: Math.floor(Math.random() * cols),
            y: Math.floor(Math.random() * rows)
        };
    } while(snake.some(s => s.x === food.x && s.y === food.y));

    blocks[`${food.y}-${food.x}`].classList.add("food");
}

const wasd = {w:"up", a:"left", s:"down", d:"right"};

function changeDirection(newDirection){
    if(moves[newDirection] && newDirection !== opposite[direction]){
        nextDirection = newDirection;
    }
}

document.addEventListener("keydown", e=>{
    const key = e.key.replace("Arrow", "").toLowerCase();
    changeDirection(wasd[key] || key);
});

const highScoreElement = document.querySelector("#high-score");
let highScore = Number(localStorage.getItem("snakeHighScore")) || 0;
highScoreElement.textContent = highScore;

placeFood();
render();

const modes = {
    beginner: {start: 400, fastest: 250},
    mid:      {start: 300, fastest: 150},
    advanced: {start: 200, fastest: 80}
};
const modeSelect = document.querySelector("#mode");
modeSelect.value = localStorage.getItem("snakeMode") || "beginner";

let game;
let isOver = false;
let speed;
let fastest;

function gameOver(){
    clearInterval(game);
    clearInterval(timer);
    isOver = true;
    document.querySelector("#popup-title").textContent = "Game Over";
    document.querySelector("#popup-text").textContent = `Your score: ${score}`;
    document.querySelector("#start").textContent = "Play Again";
    modeSelect.hidden = true;
    document.querySelector("#overlay").classList.remove("hidden");
}

function update(){
    direction = nextDirection;
    const head = {
        x: snake[0].x + moves[direction].x,
        y: snake[0].y + moves[direction].y
    };

    if(head.x < 0 || head.x >= cols || head.y < 0 || head.y >= rows){
        gameOver();
        return;
    }

    const eating = head.x === food.x && head.y === food.y;
    const body = eating ? snake : snake.slice(0, -1);

    if(body.some(s => s.x === head.x && s.y === head.y)){
        gameOver();
        return;
    }

    snake.forEach(segment=>{
        blocks[`${segment.y}-${segment.x}`].classList.remove("fill");
    });

    snake.unshift(head);

    if(eating){
        blocks[`${food.y}-${food.x}`].classList.remove("food");
        score++;
        scoreElement.textContent = score;
        if(score > highScore){
            highScore = score;
            highScoreElement.textContent = highScore;
            localStorage.setItem("snakeHighScore", highScore);
        }
        placeFood();
        if(speed > fastest){
            speed -= 10;
            clearInterval(game);
            game = setInterval(update, speed);
        }
    } else {
        snake.pop();
    }

    render();
}

const timeElement = document.querySelector("#time");
let seconds = 0;

let timer;
function updateTime(){
    seconds++;
    const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
    const ss = String(seconds % 60).padStart(2, "0");
    timeElement.textContent = `${mm}-${ss}`;
}

document.querySelector("#restart").addEventListener("click", ()=>{
    location.reload();
});

const overlay = document.querySelector("#overlay");
const startButton = document.querySelector("#start");

startButton.addEventListener("click", ()=>{
    if(isOver){
        location.reload();
        return;
    }
    speed = modes[modeSelect.value].start;
    fastest = modes[modeSelect.value].fastest;
    localStorage.setItem("snakeMode", modeSelect.value);
    overlay.classList.add("hidden");
    startButton.blur();
    game = setInterval(update, speed);
    timer = setInterval(updateTime, 1000);
});

document.querySelectorAll(".controls button").forEach(button=>{
    button.addEventListener("click", ()=>{
        changeDirection(button.dataset.dir);
    });
});