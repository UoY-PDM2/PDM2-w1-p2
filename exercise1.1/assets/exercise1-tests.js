import { TestResults, canvasStatus } from "https://cdn.jsdelivr.net/gh/Supportive-IDE/p5js-testing-demo@latest/p5jsTestingLibrary.js";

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
            if (expected[i] !== actual[i]) {
                return false;
            }
        }
        return true;
    }
    return false;
}

function testAsc() {
    const dummy = [2, 5, 3, 1];

    try {
        dummy.sort(sortAscending);
        if (arrayEquals([1, 2, 3, 5], dummy)) {
            TestResults.addPass("The <code>sortAscending()</code> function correctly sorts a test array.");
        } else {
            TestResults.addFail("The <code>sortAscending()</code> function does not correctly sort a test array.")
        }
    } catch (e) {
        TestResults.addFail(`Unable to test <code>sortAscending()</code> due to an error message: ${e.toString()}.`)
    }
}

function testDesc() {
    const dummy = [2, 5, 3, 1];

    try {
        dummy.sort(sortAscending);
        if (arrayEquals([5, 3, 2, 1], dummy)) {
            TestResults.addPass("The <code>sortDescending()</code> function correctly sorts a test array.");
        } else {
            TestResults.addFail("The <code>sortDescending()</code> function does not correctly sort a test array.")
        }
    } catch (e) {
        TestResults.addFail(`Unable to test <code>sortDescending()</code> due to an error message: ${e.toString()}.`)
    }
}

function isSorted(isAscending) {
    const dummy = [];
    if (isAscending) {
        for (let i = 0; i < 100; i++) {
            dummy.push((i + 1) * 4);
        }
    } else {
        for (let i = 99; i >= 0; i--) {
            dummy.push((i + 1) * 4);
        }
    }
    return arrayEquals(data, dummy);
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
    
    // sortAscending on dummy array
    testAsc();
    // sortDescending on dummy array
    testDesc();

    // data is not sorted when the page loads
    if (isSorted(true)) {
        TestResults.addFail("The <code>data</code> array is sorted when the page loads. Have you passed an anonymous function to the button event listener?")
    } else {
        TestResults.addPass("The <code>data</code> array is not sorted when the page loads.")
    }
    // can simulate mouse clicks on buttons
    TestResults.addWarning("Unable to automatically test if the button event listeners are correctly implemented. Check these manually.")
    
    // This statement should be last - displays the messages added above
    TestResults.display(resultsDiv);
}

// Calls waitForP5() every half second until p5.js finishes loading
const loadTimer = setInterval(waitForP5, 500);
