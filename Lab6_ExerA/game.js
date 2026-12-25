// Global state variables
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let winStreak = 0;
let results = [];

// Start the game after checking that name is not empty
function startGame() {
    let name = document.getElementById("playerName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    gameStarted = true;
    document.getElementById("welcomeMsg").innerHTML = "Welcome, <strong>" + name + "</strong>! Pick Rock, Paper, or Scissors.";
    document.getElementById("startTime").innerHTML = "Session started: " + new Date();
}

// Generate random choice for computer using array + Math.random()/Math.floor()
function getComputerChoice() {
    let choices = ["rock", "paper", "scissors"];
    let randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

// Play one round when player clicks Rock, Paper, or Scissors
function playRound(playerChoice) {
    if (!gameStarted) {
        alert("Click Start Game first.");
        return;
    }

    let computerChoice = getComputerChoice();

    // Update images and choice labels
    document.getElementById("playerImg").src = playerChoice + ".png";
    document.getElementById("computerImg").src = computerChoice + ".png";
    document.getElementById("playerChoiceLabel").innerHTML = playerChoice;
    document.getElementById("computerChoiceLabel").innerHTML = computerChoice;

    let roundResult = "";
    let resultEl = document.getElementById("result");
    let playerCard = document.getElementById("playerCard");
    let computerCard = document.getElementById("computerCard");

    // Decide winner with if...else
    if (playerChoice === computerChoice) {
        roundResult = "Draw";
        draws++;
        winStreak = 0;
        resultEl.innerHTML = "Draw! Both chose " + playerChoice + ".";
        resultEl.style.color = "grey";
        playerCard.style.borderColor = "#94a3b8";
        computerCard.style.borderColor = "#94a3b8";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
    ) {
        roundResult = "Win";
        wins++;
        winStreak++;
        resultEl.innerHTML = "You Win! " + playerChoice + " beats " + computerChoice + "!";
        resultEl.style.color = "green";
        playerCard.style.borderColor = "#22c55e";
        computerCard.style.borderColor = "#ef4444";
    } else {
        roundResult = "Lose";
        losses++;
        winStreak = 0;
        resultEl.innerHTML = "You Lose! " + computerChoice + " beats " + playerChoice + ".";
        resultEl.style.color = "red";
        playerCard.style.borderColor = "#ef4444";
        computerCard.style.borderColor = "#22c55e";
    }

    // Show win streak message if player wins 2 or more times in a row
    let streakEl = document.getElementById("streakMsg");
    if (winStreak >= 2) {
        streakEl.innerHTML = "Win Streak: " + winStreak + " in a row!";
    } else {
        streakEl.innerHTML = "";
    }

    // Store result in array and update scoreboard
    results.push(roundResult);
    document.getElementById("wins").innerHTML = wins;
    document.getElementById("losses").innerHTML = losses;
    document.getElementById("draws").innerHTML = draws;

    // Add new row to history table
    let roundNumber = results.length;
    document.getElementById("historyBody").innerHTML +=
        "<tr>" +
        "<td>" + roundNumber + "</td>" +
        "<td>" + playerChoice + "</td>" +
        "<td>" + computerChoice + "</td>" +
        "<td><strong>" + roundResult + "</strong></td>" +
        "</tr>";
}

// Count wins with a for loop and calculate rounded win percentage
function showSummary() {
    if (results.length === 0) {
        document.getElementById("summaryMsg").innerHTML = "No rounds played yet. Play at least one round first!";
        return;
    }

    let winCount = 0;
    for (let i = 0; i < results.length; i++) {
        if (results[i] === "Win") {
            winCount++;
        }
    }

    let percentage = Math.round((winCount / results.length) * 100);
    document.getElementById("summaryMsg").innerHTML =
        "<strong>Match Summary:</strong> You played " + results.length +
        " rounds and won " + percentage + "%.";
}

// Reset all scores, array, history rows, and UI visuals
function resetGame() {
    wins = 0;
    losses = 0;
    draws = 0;
    winStreak = 0;
    results = [];

    document.getElementById("wins").innerHTML = "0";
    document.getElementById("losses").innerHTML = "0";
    document.getElementById("draws").innerHTML = "0";
    document.getElementById("historyBody").innerHTML = "";
    document.getElementById("result").innerHTML = "Game reset! Choose Rock, Paper, or Scissors.";
    document.getElementById("result").style.color = "#1e293b";
    document.getElementById("streakMsg").innerHTML = "";
    document.getElementById("summaryMsg").innerHTML = "";
    document.getElementById("playerImg").src = "rock.png";
    document.getElementById("computerImg").src = "rock.png";
    document.getElementById("playerChoiceLabel").innerHTML = "Ready";
    document.getElementById("computerChoiceLabel").innerHTML = "Ready";
    document.getElementById("playerCard").style.borderColor = "#e2e8f0";
    document.getElementById("computerCard").style.borderColor = "#e2e8f0";
}
