(() => {
  const board = document.getElementById("memoryBoard");
  const scoreEl = document.getElementById("gameScore");
  const movesEl = document.getElementById("gameMoves");
  const restartBtn = document.getElementById("restartGameBtn");
  const overlay = document.getElementById("gameOverlay");
  const resultText = document.getElementById("gameResultText");
  const playAgainBtn = document.getElementById("playAgainBtn");
  const controlBtns = document.querySelectorAll("[data-control]");

  if (!board) return;

  const icons = ["🚀", "🛰️", "🌕", "⭐", "🪐", "☄️", "👩‍🚀", "🌌"];
  const cols = 4;
  const maxMoves = 30;
  let cards = [];
  let firstPick = null;
  let secondPick = null;
  let lockBoard = false;
  let matches = 0;
  let score = 0;
  let moves = maxMoves;
  let selected = 0;

  const shuffle = (arr) => {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  };

  const updateHud = () => {
    scoreEl.textContent = String(score);
    movesEl.textContent = String(moves);
  };

  const clearSelection = () => {
    board.querySelectorAll(".memory-card").forEach((el) => el.classList.remove("is-selected"));
    const selectedCard = board.querySelector(`[data-index="${selected}"]`);
    selectedCard?.classList.add("is-selected");
  };

  const showResult = (win) => {
    const winMsg = `任務成功！你完成太空配對，最終分數 ${score}。`;
    const loseMsg = `燃料耗盡！你的分數是 ${score}，再試一次突破紀錄。`;
    resultText.textContent = win ? winMsg : loseMsg;
    overlay.classList.add("is-open");
  };

  const checkGameEnd = () => {
    if (matches === icons.length) {
      showResult(true);
      return true;
    }
    if (moves <= 0) {
      showResult(false);
      return true;
    }
    return false;
  };

  const flipCard = (index) => {
    if (lockBoard) return;
    const card = cards[index];
    if (!card || card.flipped || card.matched) return;

    card.flipped = true;
    const cardEl = board.querySelector(`[data-index="${index}"]`);
    cardEl?.classList.add("is-flipped");
    cardEl.textContent = card.symbol;

    if (firstPick === null) {
      firstPick = index;
      return;
    }

    secondPick = index;
    moves -= 1;
    updateHud();
    lockBoard = true;

    const first = cards[firstPick];
    const second = cards[secondPick];

    if (first.symbol === second.symbol) {
      first.matched = true;
      second.matched = true;
      score += 15;
      matches += 1;
      board
        .querySelector(`[data-index="${firstPick}"]`)
        ?.classList.add("is-matched");
      board
        .querySelector(`[data-index="${secondPick}"]`)
        ?.classList.add("is-matched");
      firstPick = null;
      secondPick = null;
      lockBoard = false;
      updateHud();
      checkGameEnd();
      return;
    }

    score = Math.max(0, score - 4);
    updateHud();
    window.setTimeout(() => {
      [firstPick, secondPick].forEach((id) => {
        const c = cards[id];
        c.flipped = false;
        const el = board.querySelector(`[data-index="${id}"]`);
        if (el) {
          el.classList.remove("is-flipped");
          el.textContent = "🌠";
        }
      });
      firstPick = null;
      secondPick = null;
      lockBoard = false;
      checkGameEnd();
    }, 650);
  };

  const renderBoard = () => {
    board.innerHTML = "";
    cards.forEach((card, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "memory-card";
      button.dataset.index = String(index);
      button.setAttribute("aria-label", `第 ${index + 1} 張太空卡牌`);
      button.textContent = card.flipped || card.matched ? card.symbol : "🌠";
      button.addEventListener("click", () => {
        selected = index;
        clearSelection();
        flipCard(index);
      });
      board.append(button);
    });
    clearSelection();
  };

  const moveSelection = (direction) => {
    const total = cards.length;
    let row = Math.floor(selected / cols);
    let col = selected % cols;
    if (direction === "up") row = (row - 1 + total / cols) % (total / cols);
    if (direction === "down") row = (row + 1) % (total / cols);
    if (direction === "left") col = (col - 1 + cols) % cols;
    if (direction === "right") col = (col + 1) % cols;
    selected = row * cols + col;
    clearSelection();
  };

  const newGame = () => {
    const deck = shuffle([...icons, ...icons]);
    cards = deck.map((symbol) => ({ symbol, flipped: false, matched: false }));
    firstPick = null;
    secondPick = null;
    lockBoard = false;
    matches = 0;
    score = 0;
    moves = maxMoves;
    selected = 0;
    overlay.classList.remove("is-open");
    updateHud();
    renderBoard();
  };

  document.addEventListener("keydown", (event) => {
    const controlMap = {
      ArrowUp: "up",
      ArrowDown: "down",
      ArrowLeft: "left",
      ArrowRight: "right"
    };
    if (controlMap[event.key]) {
      event.preventDefault();
      moveSelection(controlMap[event.key]);
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      flipCard(selected);
    }
  });

  controlBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const control = btn.getAttribute("data-control");
      if (control === "flip") {
        flipCard(selected);
        return;
      }
      moveSelection(control);
    });
  });

  restartBtn?.addEventListener("click", newGame);
  playAgainBtn?.addEventListener("click", newGame);

  newGame();
})();
