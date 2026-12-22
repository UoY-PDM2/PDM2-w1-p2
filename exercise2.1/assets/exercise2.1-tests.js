import { TestResults, canvasStatus, simulateKeyboardEvent, advanceToFrame, getShapes } from "https://cdn.jsdelivr.net/gh/Supportive-IDE/p5js-testing-demo@latest/p5jsTestingLibrary.js";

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
/**
 * Checks if two arrays are equal.
 * @param {any[]} expected The expected array
 * @param {any[]} actual The actual array
 * @returns {boolean} True if the arrays are the same length and have the same values in the same order. False otherwise.
 */
function arrayEquals(expected, actual) {
    if (typeof expected === typeof actual && expected.length === actual.length) {
        for (let i = 0; i < actual.length; i++) {
            if (expected[i].suit !== actual[i].suit || expected[i].value !== actual[i].value) {
                console.log("failed at i", expected[i].suit, expected[i].value, actual[i].suit, actual[i].value)
                return false;
            }
        }
        return true;
    }
    console.log(typeof expected === typeof actual, expected.length === actual.length)
    return false;
}

async function testSetup() {
    async function waitForCards() {
        if (searchDeck.length !== 50 || drawPile.length !== 50) {
            await sleep(50);
            await waitForCards();
        } else {
            return true;
        }
    }

    await waitForCards();

    
    return true;
}

/**
 * Pauses the execution for a specified number of milliseconds.
 * @param {number} ms 
 * @returns {Promise} A promise that resolves after a specified number of milliseconds.
 */
const sleep = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

async function testCardsDiffer() {
    await testSetup();

    const cardSort = (a, b) => {
        if (a.name < b.name) {
            return -1;
        } else if (a.name > b.name) {
            return 1;
        }
        return 0;
    }

    // Put the two decks in the same order
    searchDeck.sort(cardSort);
    drawPile.sort(cardSort);

    if (searchDeck.length === 50 && drawPile.length === 50) {
        let matchFound = false;
        for (let i = 0; i < 50; i++) {
            if (searchDeck[i] === drawPile[i]) {
                TestResults.addFail(`<code>searchDeck</code> and <code>drawPile</code> contain the same <code>Card</code> objects. Create two separate instances of each card instead of putting the same object in both arrays.`);
                matchFound = true;
                break;
            }
        }
        if (!matchFound) {
            TestResults.addPass("<code>searchDeck</code> and <code>drawPile</code> contain different card objects.");
        }
    } else {
        TestResults.addFail("The card decks have not finished loading. Unable to run checks.")
    }
}

function testMatching() {
    if (searchDeck[0].name === drawPile[0].name) {
        if (searchDeck[0] === drawPile[0]) {
            TestResults.addFail("Unable to test <code>isMatchingCard()</code> because the decks contain the same object references.")
        } else if (isMatchingCard(searchDeck[0], drawPile[0])) {
            TestResults.addPass(`<code>isMatchingCard()</code> recognises that two cards with the same suit and value are equivalent.`);
        } else {
            TestResults.addFail(`<code>isMatchingCard()</code> returns <code>false</code> when passed the ${searchDeck[0].name} from the search deck and the ${drawPile[0].name} from the draw pile.`);
        }
    } else {
        TestResults.addFail("Unable to test <code>isMatchingCard()</code> because the decks are not in the expected order.");
    }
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


    // YOUR TESTS HERE. Write unit test functions and use TestResults static methods to show test results e.g.:

    
    // check the two arrays hold different cards
    await testCardsDiffer();
    // check that matching cards match properly
    testMatching();
    
    
    // This statement should be last - displays the messages added above
    TestResults.display(resultsDiv);
}

// Calls waitForP5() every half second until p5.js finishes loading
const loadTimer = setInterval(waitForP5, 500);
