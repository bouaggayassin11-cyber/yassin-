const btn = document.getElementById('theme-toggle');
const body = document.body;
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'light') {
    body.classList.add('light-mode');
    if (btn) btn.textContent = '☀️';
} else {
    if (btn) btn.textContent = '🌙';
}

if(btn){
    btn.addEventListener('click', ()=>{
        body.classList.toggle('light-mode');

        if(body.classList.contains('light-mode')){
            btn.textContent = '☀️';
            localStorage.setItem('theme', 'light');
        }else{
            btn.textContent = '🌙';
            localStorage.setItem('theme', 'dark');
        }
    });
}








const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filterValue = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === cardCategory) {
                    card.classList.remove('hide'); 
                } else {
                    card.classList.add('hide');   
                }
            });
        });
    });
}







const rollBtn = document.getElementById('roll-btn');
const playerDice = document.getElementById('player1-dice');
const cpuDice = document.getElementById('player2-dice');
const winnerMessage = document.getElementById('winner-message');


function playDiceSound(type) {
    let audioPath = "";

    if (type === "rolling") {
        audioPath = 'sound/roll.wav'; 
    } else if (type === "win") {
        audioPath = 'sound/win.wav';  
    } else if (type === "draw") {
        audioPath = 'sound/draw.wav';
    }

    if (audioPath) {
        const audio = new Audio(audioPath);
        audio.currentTime = 0;
        audio.play().catch(error => {
            console.log("Audio error:", error);
        });
        if (type === "rolling") {
            setTimeout(() => {
                audio.pause();
                audio.currentTime = 0;

            }, 400); 
    }
    }
}    

function updateDice(diceElement, roll) {
    diceElement.setAttribute('data-roll', roll);
    diceElement.innerHTML = ''; 
    
    for (let i = 0; i < roll; i++) {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        diceElement.appendChild(dot);
    }
}

if (rollBtn) {
    rollBtn.onclick = function() {
        winnerMessage.textContent = "Rolling... 🎲";
        rollBtn.disabled = true;

   
        playDiceSound("rolling");

        setTimeout(() => {
            const playerRoll = Math.floor(Math.random() * 6) + 1;
            const cpuRoll = Math.floor(Math.random() * 6) + 1;

            updateDice(playerDice, playerRoll);
            updateDice(cpuDice, cpuRoll);

            if (playerRoll > cpuRoll) {
                winnerMessage.textContent = "🎉 Player 1 Wins!";
                playDiceSound("win"); 
            } else if (playerRoll < cpuRoll) {
                winnerMessage.textContent = "🎉 Player 2 Wins!";
                playDiceSound("win");
            } else {
                winnerMessage.textContent = "🤝 It's a Draw!";
                playDiceSound("draw"); 
            }

            rollBtn.disabled = false;
        }, 500);
    };
}






const buttonColours = ["red" , "blue" , "green" , "yellow"];
let gamePattern = [];
let userClickedPattern = [];

let started = false;
let level = 0;

const startBtn = document.getElementById("start-simon-btn");
const levelTitle = document.getElementById("level-title");

if (startBtn){
    startBtn.addEventListener("click" , function(){
        if(!started){
            nextSequence();
            started = true;
            startBtn.style.display = "none";
        }
    });
}

document.addEventListener("keydown" , function(){
    if(!started){
        nextSequence();
        started = true;
        startBtn.style.display = "none"
    }
});

const simonButtons = document.querySelectorAll(".btn-simon");
simonButtons.forEach(function(btn){
    btn.addEventListener("click" , function(){
        if (!started) return;
        const userChosenColour = this.getAttribute("id");
        userClickedPattern.push(userChosenColour);
        playSound(userChosenColour);
        animatePress(userChosenColour);
        checkAnswer(userClickedPattern.length - 1);
    });
});

function nextSequence(){
    userClickedPattern = [];
    level++;
    levelTitle.textContent = "Level " + level;
    
    const randomNumber = Math.floor(Math.random() * 4);
    const randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    gamePattern.forEach((colour, index) => {
        setTimeout(() => {
            const chosenBtn = document.getElementById(colour);
            if(chosenBtn){
                chosenBtn.style.opacity = "0.2";
                setTimeout(() => {
                    chosenBtn.style.opacity = "1";
                }, 150);
                playSound(colour);
            }
        }, (index + 1) * 600); 
    });
}

function checkAnswer(currentLevel){
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        if(userClickedPattern.length === gamePattern.length){
            setTimeout(function(){
                nextSequence();
            } , 1000);
        }
    }else{
        playSound("wrong");
        document.body.classList.add("game-over");
        levelTitle.textContent = "Game Over! Press Start or Key to Restart";

        setTimeout(function(){
            document.body.classList.remove("game-over");
        },200 );
        startOver();
    }
}

function playSound(name) {
  let audio;

  if (name === "wrong"){
    audio = new Audio ('sound/GameOver.wav');
  }else{
    audio = new Audio('sound/MenuClick.wav');
  }
  audio.play();
}

function animatePress(currentColor) {
    const activeButton = document.getElementById(currentColor);
    if(activeButton){
        activeButton.classList.add("pressed");
        setTimeout(function(){
            activeButton.classList.remove("pressed");
        }, 100);
    }
}

function startOver(){
    level = 0 ;
    gamePattern = [];
    started = false;
    if(startBtn) startBtn.style.display = "inline-block " ;
}
