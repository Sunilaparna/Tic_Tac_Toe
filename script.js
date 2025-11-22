let boxes = document.querySelectorAll(".box");

let resetbtn = document.querySelector("#rst-btn"); 
let newGameBtn=document.querySelector("#new-game");
let winContainer= document.querySelector(".msg-win-container");
let msg = document.querySelector("#msg");



let turnO = true; 
let count=0

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        count = count+1;
        console.log(count);
        if(turnO){
            box.innerText ="O";
            turnO=false;
        }else{
            box.innerText ="X";
            turnO=true;
        }
      box.disabled=true; 
      checkWinner(count);
    })
})

const disableBtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const showDrawMsg =()=>{
    msg.innerText="Its a draw !!";
    winContainer.classList.remove("hide");
}
const showWinner=(winner)=>{
    msg.innerText=`Congratulation,Winner is ${winner}`;
    winContainer.classList.remove("hide");
    disableBtn();
}

const checkWinner=(count)=>{
    let winnerFound=false;
    for (let pattern of winPatterns) {
        let postVal1=  boxes[pattern[0]].innerText;
        let postVal2= boxes[pattern[1]].innerText;
        let postVal3=boxes[pattern[2]].innerText;
        if (postVal1 !== "" && postVal2 !== "" && postVal3 !== "") {
            if (postVal1 == postVal2 && postVal2 == postVal3) {
                winnerFound=true;
                showWinner(postVal1);
            } 
        }
    }
    if(count === 9 && !winnerFound ){
        showDrawMsg();
    }
}
const enableBtn=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const resetGame=()=>{
    turnO=true;
    enableBtn();
    winContainer.classList.add("hide");
    count=0;
}
newGameBtn.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);