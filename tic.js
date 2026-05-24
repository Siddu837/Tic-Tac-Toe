let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");
let newgameBtn = document.querySelector("#newgame");
let msgcontainer = document.querySelector(".msgcontainer");
let msg = document.querySelector("#msg");

let turnO= true; // player O

const winpatterns = [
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
    turnO = true;
    enableboxes();
    msgcontainer.classList.add("hide");
};

boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        
        if(turnO)
        {
            box.innerText = "O";
            turnO = false;
        }
        else
        {
            box.innerText = "X";
            turnO = true;
        }

        box.disabled =true;
        
        checkWinner();
   });

});

const disableboxes = () => {
        for(let box of boxes) {
            box.disabled = true;
        }
};

const enableboxes = () => {
        for(let box of boxes) {
            box.disabled = false;
            box.innerText = "";
        }
};

const showwinner = (winner) => {
        msg.innerText = `congratulations, Winner is ${winner}`;
        msgcontainer.classList.remove("hide");
        disableboxes();
};

const drawn = () => {
    msg.innerText = "drawn";
        msgcontainer.classList.remove("hide");
        disableboxes();

};

const checkWinner = () => 
    
{
    for(let pattern of winpatterns){
        
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;
        
        if(pos1val != "" && pos2val !="" && pos3val != ""){
            if(pos1val === pos2val && pos1val === pos3val){
               

                showwinner(pos1val);
            }
            
            
            
        }
        

    }

    for(let box of boxes){
        const len = boxes.length();
        if(box.innerText != ""){
            drawn();
            
        }
    }

   
    
    
};

newgameBtn.addEventListener("click" , resetgame);
resetbtn.addEventListener("click", resetgame );
