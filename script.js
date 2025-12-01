let box = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newbtn = document.querySelector("#newbtn");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");
let turn0 = true;
let moveCount = 0;
const winning = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetgame = () => {
  turn0 = true;
  moveCount = 0;
  enableboxes();
  msgcontainer.classList.add("hide");
};

box.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("box was clicked");
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
      box.style.color = "#0066ff";
    } else {
      box.innerText = "x";
      turn0 = true;
      box.style.color = "#b0413e";
    }
    box.disabled = true; // you can not overwrite particular box
    moveCount++;
    checkwinner();
  });
});

const disableboxes = () => {
  for (let boxes of box) {
    boxes.disabled = true;
  }
};

const enableboxes = () => {
  for (let boxes of box) {
    boxes.disabled = false;
    boxes.innerText = " ";
    boxes.style.color = "#b0413e";
  }
};

const showWinner = (winner) => {
  msg.innerText = `Congratulation, winner is ${winner}`;
  msgcontainer.classList.remove("hide");
  disableboxes();
};

const showDraw = () => {
  msg.innerText = "It's a Draw! No one wins.";
  msgcontainer.classList.remove("hide");
  disableboxes();
};

const checkwinner = () => {
  for (let pattern of winning) {
    let pos1val = box[pattern[0]].innerText;
    let pos2val = box[pattern[1]].innerText;
    let pos3val = box[pattern[2]].innerText;
    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        console.log("winner", pos1val);

        showWinner(pos1val);
        return;
      }
    }
  }

  if (moveCount === 9) {
    showDraw();
  }
};

newbtn.addEventListener("click", resetgame);
reset.addEventListener("click", resetgame);
