import { TestResults, canvasStatus, simulateMousePosition, runMouseClick} from "https://cdn.jsdelivr.net/gh/Supportive-IDE/p5js-testing-demo@latest/p5jsTestingLibrary.js";

/**
 * A hacky way to wait for p5js to load the canvas. Include in all exercise test files.
 */
function waitForP5() {
    const canvases = document.getElementsByTagName("canvas");
    if (canvases.length > 0) { // p5.js has loaded i.e. drawn a canvas
        clearInterval(loadTimer); // Stop the timer
        runTests(canvases[0]); // Run the tests below
    }
}

//#region Test functions for this exercise only


function testCreateBoard() {
    board = [];
    createBoard();
    if (board.length !== 3) {
        return false;
    }
    for (const row of board) {
        if (row.length !== 3) {
            return false;
        }
        for (const col of row) {
            if (col !== "") {
                return false;
            }
        }
    }
    
    return true;
}

function testPlaceX() {
    if (board.length !== 3) {
        TestResults.addFail("Unable to test playing a turn because the board has not been created correctly.");
    } else {
        let pass = true;
        for (let row = 0; row < board.length; row++) {
            if (board[row].length !== 3) {
                TestResults.addFail("Unable to test playing a turn because the board has not been created correctly.");
                return;
            }
            for (let col = 0; col < 3; col++) {
                if (row === 1 && col === 1) {
                    if (board[row][col] !== PLAYER1) {
                        TestResults.addFail(`When player 1 clicks the centre square, an "X" should be placed in the square. Found "${board[row][col]}" in board[1][1] instead.`);
                        pass = false;
                    }
                } else {
                    if (board[row][col] !== EMPTY) {
                        TestResults.addFail(`When player 1 clicks the centre square, all other squares should still be empty. Found "${board[row][col]}" in board[${row}][${col}] instead.`);
                        pass = false;
                    }
                
                }
            }
        }
        if (pass) {
            TestResults.addPass("When player 1 clicks the centre square, 'X' is stored at board[1][1].")
        }
    }
}

function testWinConditions() {
    currentPlayer = PLAYER1;
    board = [["", "", ""], ["", "", ""], ["", "", ""]]
    let result = checkWinner();
    if (result !== false) {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when the board is empty. It should return <code>false</code>.`);
    } else {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>false</code> when the board is empty.")
    }
    board = [["X", "X", ""], ["", "", ""], ["", "", ""]]
    result = checkWinner();
    if (result !== false) {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when the player does not yet have a complete horizontal line. It should return <code>false</code>.`);
    } else {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>false</code> when the player does not yet have a complete horizontal line.")
    }
    // top row
    board = [["X", "X", "X"], ["", "", ""], ["", "", ""]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a line in the top row.");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a line in the top row. It should return <code>true</code>.`);
    }
    // middle row
    board = [["", "", ""], ["X", "X", "X"], ["", "", ""]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a line in the middle row.");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a line in the middle row. It should return <code>true</code>.`);
    }
    // bottom row
    board = [["", "", ""], ["", "", ""], ["X", "X", "X"]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a line in the bottom row.");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a line in the bottom row. It should return <code>true</code>.`);
    }
    // left col
    board = [["X", "", ""], ["X", "", ""], ["X", "", ""]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a line in the left column");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a line in the left column. It should return <code>true</code>.`);
    }
    // middle col
    board = [["", "X", ""], ["", "X", ""], ["", "X", ""]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a line in the middle column");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a line in the middle column. It should return <code>true</code>.`);
    }
    // right col
    board = [["", "", "X"], ["", "", "X"], ["", "", "X"]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a line in the right column");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a line in the right column. It should return <code>true</code>.`);
    }
    // diagonal 1
    board = [["X", "", ""], ["", "X", "X"], ["", "", "X"]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a diagonal line from top left to bottom right.");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a diagonal line from top left to bottom right. It should return <code>true</code>.`);
    }
    // diagonal 2
    board = [["", "", "X"], ["X", "X", ""], ["X", "", "X"]];
    result = checkWinner();
    if (result) {
        TestResults.addPass("<code>checkWinner()</code> correctly returns <code>true</code> when player 1 has a diagonal line from top right to bottom left.");
    } else {
        TestResults.addFail(`<code>checkWinner()</code> returns <code>${result}</code> when player 1 has a diagonal line from top right to bottom left. It should return <code>true</code>.`);
    }
    // partial
}

//#endregion

/**
 * Run all tests.
 * @param {HTMLElement} canvas The HTML canvas created by p5.js
 */
async function runTests(canvas) {
    // SETUP - don't edit
    canvas.style.pointerEvents = "none"; // prevents p5.js from responding to mouse events independent of the tests
    const resultsDiv = document.getElementById("results");
    for (const e of canvasStatus.errors) {
        TestResults.addFail(`In frame ${frameCount}, ${e}`);
    }
    // END SETUP
    try {
        // YOUR TESTS HERE. Write unit test functions and use TestResults static methods to show test results e.g.:
        
        // Test the board setup
        if (testCreateBoard()) {
            TestResults.addPass("<code>createBoard()</code> fills the <code>board</code> array");
        } else {
            TestResults.addFail(`<code>createBoard()</code> does not create the <code>board</code> array as expected. The array should contain three nested arrays, each of which contains three empty strings. The value of <code>board</code> is ${board}`);
        }
        // Test mouse clicked
        simulateMousePosition(150, 150);
        runMouseClick();
        testPlaceX();
        // Test check winner
        testWinConditions();
    } catch (e) {
        TestResults.addFail(`Checking stopped because of an error: ${e.toString()}`)
    }
    // This statement should be last - displays the messages added above
    TestResults.display(resultsDiv);
}

// Calls waitForP5() every half second until p5.js finishes loading
const loadTimer = setInterval(waitForP5, 500);
