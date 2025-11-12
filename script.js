function loadGame(game) {
  const area = document.getElementById("gameArea");
  area.innerHTML = "";

  if (game === "ticTacToe") ticTacToe(area);
  else if (game === "rps") rockPaperScissors(area);
  else if (game === "guess") numberGuess(area);
}

/*TIC TAC TOE*/
function ticTacToe(area) {
  let board = Array(9).fill(null);
  let current = "X";

  const grid = document.createElement("div");
  grid.className = "grid";

  board.forEach((_, i) => {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.addEventListener("click", () => {
      if (!board[i] && !checkWin(board)) {
        board[i] = current;
        cell.textContent = current;
        const winCombo = checkWin(board);
        if (winCombo) {
          winCombo.forEach(idx => grid.children[idx].classList.add("win"));
          setTimeout(() => alert(`${current} Wins!`), 200);
        } else if (board.every(Boolean)) {
          alert("It's a Draw!");
        } else {
          current = current === "X" ? "O" : "X";
        }
      }
    });
    grid.appendChild(cell);
  });

  const restart = document.createElement("button");
  restart.textContent = "Restart Game";
  restart.onclick = () => loadGame("ticTacToe");

  area.appendChild(grid);
  area.appendChild(restart);

  function checkWin(b) {
    const combos = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];
    return combos.find(([a,b1,c]) => b[a] && b[a] === b[b1] && b[a] === b[c]);
  }
}

/*ROCK PAPER SCISSORS*/
function rockPaperScissors(area) {
  const options = ["✊", "✋", "✌️"];
  const userHand = document.createElement("div");
  userHand.className = "hand";
  const aiHand = document.createElement("div");
  aiHand.className = "hand";
  const msg = document.createElement("h3");

  const btns = document.createElement("div");
  options.forEach((emoji, i) => {
    const btn = document.createElement("button");
    btn.textContent = ["Rock","Paper","Scissors"][i];
    btn.onclick = () => {
      userHand.textContent = emoji;
      aiHand.textContent = options[Math.floor(Math.random()*3)];
      userHand.style.animation = aiHand.style.animation = "none";
      void userHand.offsetWidth; // reset animation
      userHand.style.animation = aiHand.style.animation = "bounce 0.8s infinite alternate";

      const result = decide(btn.textContent, aiHand.textContent);
      msg.textContent = result;
    };
    btns.appendChild(btn);
  });

  area.appendChild(userHand);
  area.appendChild(aiHand);
  area.appendChild(btns);
  area.appendChild(msg);

  function decide(player, aiEmoji) {
    const ai = aiEmoji === "✊" ? "Rock" : aiEmoji === "✋" ? "Paper" : "Scissors";
    if (player === ai) return "It's a Draw!";
    if (
      (player === "Rock" && ai === "Scissors") ||
      (player === "Paper" && ai === "Rock") ||
      (player === "Scissors" && ai === "Paper")
    ) return "You Win! 🎉";
    return "You Lose 😢";
  }
}

/*NUMBER GUESS*/
function numberGuess(area) {
  const box = document.createElement("div");
  box.id = "guessBox";

  const title = document.createElement("h3");
  title.textContent = "Guess a number between 1 and 20";

  const input = document.createElement("input");
  input.type = "number";
  input.min = 1;
  input.max = 20;

  const btn = document.createElement("button");
  btn.textContent = "Check";

  const result = document.createElement("div");
  result.id = "result";

  const secret = Math.floor(Math.random() * 20) + 1;
  let attempts = 0;

  btn.onclick = () => {
    const guess = Number(input.value);
    if (!guess) return;
    attempts++;
    if (guess === secret) {
      result.textContent = `🎉 Correct! You guessed in ${attempts} tries.`;
      result.style.color = "#00ffcc";
    } else if (guess > secret) {
      result.textContent = "Too high! Try smaller 🔽";
      result.style.color = "#ffb703";
    } else {
      result.textContent = "Too low! Try bigger 🔼";
      result.style.color = "#ffd60a";
    }
  };

  box.append(title, input, btn, result);
  area.appendChild(box);
}
