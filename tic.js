let boxes=document.querySelectorAll('.box');
let reset=document.querySelector("#reset");
let newbtn=document.querySelector("#new-game");
let titleContainer=document.querySelector('.title-container');
let msg1=document.querySelector('#msg');
let turn0=true;
const  patternResults=[
  [0,1,2],
  [0,3,6],
  [0,4,8],
  [1,4,7],
  [2,5,8],
  [2,4,6],
  [3,4,5],
  [6,7,8]


];

const resetGame=()=>{
  turn0=true;
 
  titleContainer.classList.add("hide");
}
boxes.forEach((box)=>{
box.addEventListener("click",()=>{
  console.log("button was clicked")
  if(turn0){
    box.innerText='O'
    turn0=false;  
  }
  else{
    box.innerText='X';
    turn0=true;
  }
  box.disabled=true;
  checkWinner();
})
});
const disabledboxes=()=>{
  for(let box of boxes){
    box.disabled=true;
    box.innerText='';

  }
};  
const enabledboxes=()=>{
  for(let box of boxes){
    box.enabled=false;
  }
}
const showWinner=(winner)=>{
 alert(`Congrats, winner is  ${winner}`);

titleContainer.classList.remove('hide');
disabledboxes();


}
const checkWinner=() =>{
  for(let pattern of patternResults){
    
    let pos1Val=boxes[pattern[0]].innerText;
    let pos2Val=boxes[pattern[1]].innerText;
    let pos3Val=boxes[pattern[2]].innerText;
     
    if(pos1Val !="" && pos2Val !="" && pos3Val !=""){
      if(pos1Val===pos2Val && pos2Val===pos3Val){
        console.log("winner",pos1Val);

        showWinner(pos1Val);
      }
    }

  }
};
 newbtn.addEventListener("click",resetGame);
  reset.addEventListener("click",resetGame);