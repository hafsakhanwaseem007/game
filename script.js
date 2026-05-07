let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector("#reset");
let newgamebtn=document.querySelector("#new-btn");
let msg=document.querySelector("#msg");

let turnO=true;
 const winpatterns=[ 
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
        if(turnO=== true){
            box.innerText="O";
            turnO=false;
        }
        else{
             box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});
const disablebtn=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enablebtn=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showwinner=(winner)=>{
msg.innerText=`winner yahh! ${winner}`;
msg.classList.remove("hide");
}
const checkwinner=()=>{

for(pattern of winpatterns){
let posval1=boxes[pattern[0]].innerText;
let posval2=boxes[pattern[1]].innerText;
let posval3=boxes[pattern[2]].innerText;
if(posval1 !="" && posval2 !="" && posval3 !=""
){
    if(posval1===posval2&&posval2===posval3){
        showwinner(posval1);
disablebtn();
    }
}
}

}
 

const resetgame=()=>{
    turnO=true;
    enablebtn();
    msg.classList.add("hide");
}
 newgamebtn.addEventListener("click",resetgame);
  resetbtn.addEventListener("click",resetgame);