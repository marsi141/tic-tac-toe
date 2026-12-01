const cells=document.querySelectorAll(".cells");
const clear=document.getElementById("clear");

let currentPlayer="X";
let boardState = ["","","","","","","","",""]
let gameActiveStatus=true;

const winningCondition=[
                    [0,1,2],[3,4,5],[6,7,8], //rows
                    [0,3,6],[1,4,7],[2,5,8], //columns
                    [0,4,8],[2,4,6] //diagonals
                ]; 


function handleCellClick(event){

    const clickedCell=event.target;
    const cellIndex= parseInt(clickedCell.getAttribute("data-index"));

    if (boardState[cellIndex] !=="" || !gameActiveStatus){
        return;
    }
    boardState[cellIndex]=currentPlayer;
    clickedCell.textContent=currentPlayer;
    checkResult();
    currentPlayer=currentPlayer ==="X"?"O":"X";

}   
function checkResult(){

    let roundWon=false;
    let i;
    for (i=0;i<winningCondition.length;i++){


            const [a,b,c]=winningCondition[i];
            if (boardState[a] ==="" || boardState[b]==="" || boardState[c]===""){
                continue;
    }
    if (boardState[a]===boardState[b] && boardState[b]===boardState[c]){

        roundWon=true;
        break;
    }

}
if(roundWon){

    alert(`player ${currentPlayer} has won!` );
    gameActiveStatus=false;
    return;

}

if(!boardState.includes("")){

    alert("Its a tie!");
    gameActiveStatus=false;
    return;

}


}

cells.forEach(cell=>{


    cell.addEventListener("click",handleCellClick       );
});
