let playerScore = Number(localStorage.getItem("playerScore")) || 0;
let computerScore = Number(localStorage.getItem("computerScore")) || 0;
let gamesPlayed = Number(localStorage.getItem("gamesPlayed")) || 0;
let streak = Number(localStorage.getItem("streak")) || 0;
let history = JSON.parse(localStorage.getItem("history")) || [];

const emojis = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️"
};

updateUI();

function playGame(playerChoice){

    const choices = ["rock","paper","scissors"];

    const computerChoice =
        choices[Math.floor(Math.random()*3)];

    document.getElementById("playerChoice").textContent =
        emojis[playerChoice];

    document.getElementById("computerChoice").textContent =
        emojis[computerChoice];

    let result = "";

    if(playerChoice === computerChoice){

        result = "🤝 It's a Draw!";

    }

    else if(

        (playerChoice==="rock" && computerChoice==="scissors") ||

        (playerChoice==="paper" && computerChoice==="rock") ||

        (playerChoice==="scissors" && computerChoice==="paper")

    ){

        result = "🎉 You Win!";

        playerScore++;

        streak++;

    }

    else{

        result = "💻 Computer Wins!";

        computerScore++;

        streak = 0;

    }

    gamesPlayed++;

    document.getElementById("result").textContent = result;

    history.unshift(
        `${emojis[playerChoice]} You vs ${emojis[computerChoice]} Computer ➜ ${result}`
    );

    if(history.length>10){

        history.pop();

    }

    saveData();

    updateUI();

}

function updateUI(){

    document.getElementById("playerScore").textContent =
        playerScore;

    document.getElementById("computerScore").textContent =
        computerScore;

    document.getElementById("gamesPlayed").textContent =
        gamesPlayed;

    document.getElementById("streak").textContent =
        streak;

    const winRate =
        gamesPlayed===0
        ?0
        :Math.round((playerScore/gamesPlayed)*100);

    document.getElementById("winRate").textContent =
        winRate+"%";

    const list =
        document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(match=>{

        const li =
            document.createElement("li");

        li.textContent = match;

        list.appendChild(li);

    });

}

function saveData(){

    localStorage.setItem(
        "playerScore",
        playerScore
    );

    localStorage.setItem(
        "computerScore",
        computerScore
    );

    localStorage.setItem(
        "gamesPlayed",
        gamesPlayed
    );

    localStorage.setItem(
        "streak",
        streak
    );

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

}

function resetGame(){

    playerScore = 0;
    computerScore = 0;
    gamesPlayed = 0;
    streak = 0;
    history = [];

    localStorage.clear();

    document.getElementById("playerChoice").textContent =
        "❔";

    document.getElementById("computerChoice").textContent =
        "❔";

    document.getElementById("result").textContent =
        "Make Your Move!";

    updateUI();

}