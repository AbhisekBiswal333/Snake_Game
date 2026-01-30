let board = document.querySelector(".board");
const startbutton=document.querySelector(".btn-start");
const modal=document.querySelector(".modal");
const StartGameModal=document.querySelector(".start-game");
const GameOver=document.querySelector(".game-over");
const RestartButton=document.querySelector(".btn-restart");
const HighScoreElement=document.querySelector("#high-score");
const ScoreElement=document.querySelector("#score");
const TimeElement=document.querySelector("#time");
const blockheight = 50;
const blockwidth = 50;

let HighScore=localStorage.getItem("highscore") || 0;
let score=0;
let time=`00-00`;
HighScoreElement.innerText=HighScore;
const cols = Math.floor(board.clientWidth / blockwidth);
const rows = Math.floor(board.clientHeight / blockheight);


let intervalId = null;
let timerintervalId=null;
let food ={x:Math.floor(Math.random() * rows),y:Math.floor(Math.random() )* cols};

const blocks = [];
let snake = [
  {
    x: 1,
    y: 3,
  }
];

let direction = "right";


for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    block.classList.add("block");
    board.appendChild(block);
    // block.innerText = `${row}-${col}`;
    blocks[`${row}-${col}`] = block;
  }
}

function render() {
    let head = null;

   blocks[`${food.x}-${food.y}`].classList.add("food");



  if (direction == "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  }
  else if(direction == "down"){
    head={ x: snake[0].x + 1, y: snake[0].y };
  }else if(direction == "right"){
    head={ x: snake[0].x, y: snake[0].y +1 };
  }else{
    head=head={ x: snake[0].x - 1, y: snake[0].y };
  }
  
  //Wall Collision Logic
   if(head.x < 0 || head.x>=rows || head.y < 0 || head.y >= cols){
      modal.style.display="flex";
      StartGameModal.style.display="none";
      GameOver.style.display="flex";
      clearInterval(intervalId);
      return;
  
   }

  //Food Consume Logic
  if(head.x == food.x && head.y == food.y){
    blocks[`${food.x}-${food.y}`].classList.remove("food");
    food = {
        x:Math.floor(Math.random() * rows),y:Math.floor(Math.random() * cols)
    }
    blocks[`${food.x}-${food.y}`].classList.add("food");
    snake.unshift(head);

    score+=10;
    ScoreElement.innerText=score;

    if(score > HighScore){
      HighScore=score;
      localStorage.setItem("highscore",HighScore.toString());
    }
  }
   

   snake.forEach(block=>{
    blocks[`${block.x}-${block.y}`].classList.remove("fill");
   })
        
   
   snake.unshift(head);
   snake.pop();
  snake.forEach((block) => {
    blocks[`${block.x}-${block.y}`].classList.add("fill");
  });
}

intervalId = setInterval(() => {
  render();
}, 1000);

startbutton.addEventListener("click",()=>{
  modal.style.display="none";
  intervalId=setInterval(() => {render()}, 1000);
  timerintervalId=setInterval(()=>{
    let[min,sec]=time.split("-").map(Number);
    if(sec == 59){
       min+=1;
       sec=0;
    }else{
      sec+=1;
    }
    time =`${min}-${sec}`;
    TimeElement.innerText=time;
  },1000);
})

RestartButton.addEventListener("click",restartGame);

function restartGame(){
  blocks[`${food.x}-${food.y}`].classList.remove("food");
  snake.forEach(block=>{
    blocks[`${block.x}-${block.y}`].classList.remove("fill");
  });
   score=0;
   time=`00-00`;
   ScoreElement.innerText=score;
   TimeElement.innerText=time;
   HighScoreElement.innerText=HighScore;

   modal.style.display="none";
   direction="down";
   snake = [{x: 1,y: 3 }];
    food ={x:Math.floor(Math.random() * rows),y:Math.floor(Math.random() )* cols};
   intervalId=setInterval(() => {
    render()
  }, 1000);
 
}


addEventListener("keydown",(event)=>{
    console.log(event.key);
    if(event.key == "ArrowUp"){
        direction = "up";
    }else if(event.key == "ArrowDown"){
        direction = "down";
    }else if(event.key == "ArrowRight"){
        direction = "right";
    }else{
        direction ="left";
    }
})
