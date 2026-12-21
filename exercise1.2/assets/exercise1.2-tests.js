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
    let lines = await loadStrings("assets/deck.txt");
    let testArr = [];

    for (const card of lines) {
        let parts = card.split(",");

        let name = parts[0].trim();
        let suit = parts[2].trim();
        let value = parseInt(parts[1].trim());
        let cardObj = new Card(name, suit, value, null);
        testArr.push(cardObj);
    }

    async function waitForImages() {
        const shapes = getShapes();
        if (shapes.length < 50) {
            await sleep(50);
            await waitForImages();
        }
        return true;
    }

    await waitForImages();
    
    return testArr;
}

/**
 * Pauses the execution for a specified number of milliseconds.
 * @param {number} ms 
 * @returns {Promise} A promise that resolves after a specified number of milliseconds.
 */
const sleep = (ms = 0) => new Promise(resolve => setTimeout(resolve, ms));

async function testSuitSort() {
    let cards = await testSetup();

    cards.sort((a, b) => {
        if (a.suit < b.suit) return -1;
        if (a.suit > b.suit) return 1;
        if (a.suit === b.suit) {
            return a.value - b.value;
        }
    });


    if (window.hasOwnProperty("keyPressed")) {
        simulateKeyboardEvent(keyPressed, "s");
    } else if (window.hasOwnProperty("keyReleased")) {
        simulateKeyboardEvent(keyReleased, "s");
    }

    

    await advanceToFrame(frameCount + 2);
    console.log("deck", deck);
    console.log("cards", cards);

    return arrayEquals(deck, cards);
}

async function testSuitValue() {
    let cards = await testSetup();

    cards.sort((a, b) => {
        if (a.value < b.value) return -1;
        if (b.value < a.value) return 1;
        if (a.value === b.value) {
            return a.suit < b.suit ? -1 : b.suit < a.suit ? 1 : 0;
        }
    });

    if (window.hasOwnProperty("keyPressed")) {
        simulateKeyboardEvent(keyPressed, "v");
    } else if (window.hasOwnProperty("keyReleased")) {
        simulateKeyboardEvent(keyReleased, "v");
    }

    await advanceToFrame(frameCount + 2);

    return arrayEquals(deck, cards);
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

    // Hide the buttons
    const buttons = document.querySelectorAll("button");
    for (const b of buttons) {
        b.style.display = "none";
    }

    // YOUR TESTS HERE. Write unit test functions and use TestResults static methods to show test results e.g.:

    
    // sort by suit
    const suitResult = await testSuitSort();
    if (suitResult) {
        TestResults.addPass("When the 's' key is pressed, the <code>deck</code> array is sorted by suit then value.");
    } else {
        TestResults.addFail("When the 's' key is pressed, the <code>deck</code> array is not sorted as expected.");
    }

    // sort by value
    const valueResult = await testSuitValue();
    if (valueResult) {
        TestResults.addPass("When the 'v' key is pressed, the <code>deck</code> array is sorted by value then suit.");
    } else {
        TestResults.addFail("When the 'v' key is pressed, the <code>deck</code> array is not sorted as expected.");
    }
    
    // This statement should be last - displays the messages added above
    TestResults.display(resultsDiv);
}

// Calls waitForP5() every half second until p5.js finishes loading
const loadTimer = setInterval(waitForP5, 500);
