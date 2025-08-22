let gameSeq = [];
let userSeq = [];

let btns = ["Lavender", "Salmon", "Teal", "Olive"];

let started = false;
let level = 0;
let h2 = document.querySelector("h2");
let points = document.querySelector(".highest_score");


document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("Game Started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250)
}

function userFlash(btn) {
    btn.classList.add("userFlash");
    setTimeout(function () {
        btn.classList.remove("userFlash");
    }, 250)
}


function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `level ${level}`;

    let randomIndex = Math.floor(Math.random() * 4);
    let randomcolor = btns[randomIndex];
    let randombtn = document.querySelector(`.${randomcolor}`);
    gameSeq.push(randomcolor);
    console.log(gameSeq);
    gameFlash(randombtn);
}
function btnPress() {
    let btn = this;
    userFlash(btn);

    usercolor = btn.getAttribute("id");
    userSeq.push(usercolor);
    checkAns(userSeq.length - 1);
}
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `game over! your score was <b>${level}</b></br>press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        highestpoints();
        points.innerText = `The highest score is ${highestScore}`;
        reset();
    }
}
let allbtns = document.querySelectorAll(".btn");
for (btn of allbtns) {
    btn.addEventListener("click", btnPress);
}
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
let highestScore = 0;
function highestpoints(){
    if(level > highestScore){
        highestScore = level;
    }
 };