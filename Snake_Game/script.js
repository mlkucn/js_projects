const playBoard = document.querySelector(".play-board");
const scoreElemet = document.querySelector(".score");
const highScoreElemet = document.querySelector(".high-score");
const controls = document.querySelectorAll(".controls i");

let gameOver = false;
let foodX, foodY;
let snakeX = 5, snakeY = 10;
let snakeBody = [];
let velocityX = 0, velocityY = 0;
let setIntervalId;
let score = 0;

let highScore = localStorage.getItem("high-score") || 0;
highScoreElemet.innerText = ` High Score: ${highScore}`;

const changeFoodPosition = () => {
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;
};

const handleGameOver = () =>{
    clearInterval(setIntervalId);
    alert("G A M E  O V E R..");
    location.reload();
}

const changeDirection = (e) => {
    // tuş basımına bağlı olarak değişen hız değeri
    if(e.key === "ArrowUp" && velocityY != 1 ){
        velocityX = 0;
        velocityY = -1;
    } else if(e.key === "ArrowDown"   && velocityY != -1){
        velocityX = 0;
        velocityY = 1;
    }  else if(e.key === "ArrowLeft"  && velocityX != 1){
        velocityX = -1;
        velocityY = 0;
    }  else if(e.key === "ArrowRight"   && velocityX != -1){
        velocityX = 1;
        velocityY = 0;
    }      
   
}

controls.forEach(key => {
    key.addEventListener("click", () => changeDirection({ key: key.dataset.key}) );
});


const initGame = () => {
    if(gameOver) return handleGameOver();
    let htmlMarkup = `<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`;

    if(snakeX === foodX && snakeY === foodY){
        changeFoodPosition();
        snakeBody.push([foodX, foodY]); // Yiyecek pozisyonunu yılana doğru itmek
        score++;

        highScore = score >= highScore ? score : highScore;
        localStorage.setItem("high-score", highScore);
        scoreElemet.innerText = `Score: ${score}`;
        highScoreElemet.innerText = `High Score: ${score}`;
       
    }

    for ( let i = snakeBody.length -1; i > 0; i--){
        // Yılan gövdesindeki elementlerin değerlerini birer birer ileriye kaydırmak
        snakeBody[i] = snakeBody[i - 1];
    }

    snakeBody[0] = [snakeX, snakeY]; // Yılan gövdesinin ilk elemanını mevcut yılan pozisyonuna ayarlıyorum

    //Yılanın baş pozisyonunun mevcut hıza göre güncellenmesi
    snakeX += velocityX;
    snakeY += velocityY;

    //yılanın baş pozisyonunun ayarlanması
    if(snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30){
        gameOver = true;
    }


    for(let i = 0; i < snakeBody.length; i++){
        // Yılanın vücudunun her bir parçası için bir div ekleniyor
        htmlMarkup += `<div class="head" style="grid-area: ${snakeBody[i][1]} / ${snakeBody[i][0]}"></div>`;

        if (i !== 0 && snakeBody[0][1] === snakeBody[i][1] && snakeBody[0][0] === snakeBody[i][0]){
            gameOver = true;
        }

    }

    playBoard.innerHTML = htmlMarkup;
};

changeFoodPosition();
 setIntervalId = setInterval(initGame, 125);
document.addEventListener("keydown", changeDirection);

