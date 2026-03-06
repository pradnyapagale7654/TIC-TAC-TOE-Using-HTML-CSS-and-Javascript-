let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turno = true; // true = O, false = X
let gameOver = false;

const winpatterns = [
    [0,1,2], [3,4,5], [6,7,8],
    [0,3,6], [1,4,7], [2,5,8],
    [0,4,8], [2,4,6]
];

boxes.forEach((box, index) => {
    box.addEventListener("click", () => {
        if (gameOver || box.innerText !== "") return;

        box.innerText = turno ? "O" : "X";
        turno = !turno;
        checkWinner();
    });
});

const disableboxes = () => {
    boxes.forEach(b => b.disabled = true);
}

const enableboxes = () => {
    boxes.forEach(b => {
        b.disabled = false;
        b.innerText = "";
    });
}

const showResult = (text) => {
    msg.innerText = text;
    msgContainer.classList.remove("hide");
    gameOver = true;
    disableboxes();
}

const checkWinner = () => {
    let filledBoxes = 0;

    for (let pattern of winpatterns) {
        const [a, b, c] = pattern;
        const v1 = boxes[a].innerText;
        const v2 = boxes[b].innerText;
        const v3 = boxes[c].innerText;

        if (v1 && v1 === v2 && v2 === v3) {
            showResult(`Congratulations, winner is ${v1}`);
            return;
        }
    }

    boxes.forEach(b => { if (b.innerText !== "") filledBoxes++; });

    if (!gameOver && filledBoxes === 9) {
        showResult("It's a Draw!");
    }
}

const resetgame = () => {
    turno = true;
    gameOver = false;
    enableboxes();
    msgContainer.classList.add("hide");
}

newGameBtn.addEventListener("click", resetgame);
resetbtn.addEventListener("click", resetgame);