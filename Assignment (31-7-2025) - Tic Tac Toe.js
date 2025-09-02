let board = ['1','2','3','4','5','6','7','8','9']

function printBoard(board){
	console.log(`${board[0]}|${board[1]}|${board[2]}`);
	console.log(`${board[3]}|${board[4]}|${board[5]}`);
	console.log(`${board[6]}|${board[7]}|${board[8]}`);
}

function turn(player){
	console.log(`The turn is of ${player}`) ;
	let pos = prompt("Enter the position on the board 1-9");
	pos -=1  ;
	
	while( pos < 0 || pos > 8 || board[pos] === 'X' || board[pos] === 'O'){
		pos = prompt("Invalid input or position already taken. Choose a different position (1-9):");
        pos -= 1;
	}
	board[pos] = player ;
}

function checkGame(){
	const winPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]]
	for (let pattern of winPatterns) {
		const [a,b,c] = pattern ;
		if (board[a] === board[b] && board[b]=== board[c] && (board[a] === "X" || board[a] ==="O")){
			return "Wins"
		}
	}
	if (board.every(cell => cell === 'X' || cell === 'O')) {
        return "tie";
    }
    return "play";
}

let currentPlayer = "X";
printBoard(board);

while (true) {
	turn(currentPlayer);
	printBoard(board);
	let result = checkGame();
	if (result === "Wins") {
		console.log(`${currentPlayer} wins!`);
		break;
	} else if (result === "tie") {
		console.log("It's a tie!");
		break;
	}
	if (currentPlayer === "X"){
		currentPlayer = "O";
	}else{
		currentPlayer = "X";
	}
}
