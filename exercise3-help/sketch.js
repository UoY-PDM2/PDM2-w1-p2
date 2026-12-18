const SIZE = 3; // The number of squares on the board i.e. 3 x 3
const PLAYER1 = "X"; // The mark the human player puts on the board
const PLAYER2 = "O"; // The mark the computer player puts on the board
const EMPTY = ""; // Represents an empty square on the board

let board = []; // This will be a 2D array to store the locations of the Xs and Os
let currentPlayer = PLAYER1; // This tracks whose turn it is

function setup() {
    createCanvas(300, 300);

    // General text settings. Feel free to change these! (May affect how your board displays)
    textAlign(CENTER, CENTER);
    textSize(36);

    // Do not edit these two lines
    createBoard();
    drawBoard();

}

function draw() {} // Leave empty. Not needed.

/**
 * Fills the board array with empty strings
 */
function createBoard() {
    // TODO: Use two nested for loops to fill the board array
    // The job of the outer loop is to represent the rows. The inner loop will 
    // fill each column in a row with empty strings.
    // When this function is finished, the board array should look like this:
    // [["", "", ""], ["", "", ""], ["", "", ""]]

}


/**
 * Draws the board, including the outlines of each square and the placed marks.
 */
function drawBoard() {
    background(255);
    // TODO: This function should draw the lines that make up the board. It should 
    // also use the text() function to display the text stored in the board array.
    // You will need two nested for loops to display the text. You can draw the 
    // board lines at the same time (by drawing squares) or you can draw the grid 
    // lines separately.
    // The tricky part is figuring out where to draw the text. The solution is a 
    // little bit of basic maths.
    // At the start of the sketch, you should see the lines that make up the
    // board and no text.
}

function mouseClicked() {
    // Check that the player clicked on the board rather than somewhere
    // else on the page.
    if (mouseX >= 0 && mouseX <= width && mouseY >= 0 && mouseY <= height) {
        let row = getIndex(mouseX);
        let col = getIndex(mouseY);

        // TODO: Handle the current player's turn.
        // If the clicked square is empty, update the board array to put 
        // the current player's mark ("X" or "O") in the square. Then, 
        // draw the board. 


        if (checkWinner()) {
            console.log(currentPlayer, "wins!");
            // Game over. The current player has won.
            // Optional: Add some feedback (e.g. a line or a message) to show that
            // the game is over.
        } else {
            // This is a ternary. Google it to learn about the syntax.
            currentPlayer = currentPlayer === PLAYER1 ? PLAYER2 : PLAYER1;
        }
    }

}

/**
 * Gets the array index of the cell based on a coordinate.
 * @param {number} coord The coordinate of the cell.
 * @returns {number} The index of the cell.
 */
function getIndex(coord) {
    const cellSize = width / SIZE;
    return floor(coord / cellSize);
}


/**
 * Checks if the given player has won the game.
 * @returns {boolean} Returns true if the current player has won, or false if they have not won.
 */
function checkWinner() {
    // TODO: Use the board array to figure out if the current player has a complete
    // straight line in any direction (three marks in a horizontal, vertical, or 
    // diagonal line). If a winning line is found, return true. Otherwise, return false.
    
}
