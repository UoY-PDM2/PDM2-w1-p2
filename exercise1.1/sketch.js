let data;

function setup() {
    createCanvas(600, 400);
    createArray();
    rectMode(CENTER);
    createButtons();
}

function draw() {
    background(0);

    // Draw the data
    for (let i = 0; i < data.length; i++) {
        fill(255);
        rect(i * 6 + 3, height - data[i] / 2, 4, data[i]);
    }
}

/**
 * Sorts two numbers in ascending order.
 * @param {number} a 
 * @param {number} b 
 * @returns {number} A negative number if a < b, zero if a == b, and a positive number if a > b.
 */
function sortAscending(a, b) {
    
}


/**
 * Sorts two numbers in descending order.
 * @param {number} a 
 * @param {number} b 
 * @returns {number} A positive number if a < b, zero if a == b, and a negative number if a > b.
 */
function sortDescending(a, b) {
    
}

/**
 * Creates an array of 100 elements with values from 4 to 400 (inclusive) 
 * in increments of 4, and shuffles it.
 */
function createArray() {
    data = [];
    for (let i = 0; i < 100; i++) {
        data.push((i + 1) * 4);
    }
    shuffle(data, true); // This is a p5.js function. Look it up in the reference if you want to know more about it.
}

/**
 * Sets up the HTML buttons.
 */
function createButtons() {
    let ascButton = createButton('Sort Ascending');
    let descButton = createButton('Sort Descending');
    let shuffleButton = createButton('Shuffle');

    const container = select("main");
    ascButton.parent(container);
    descButton.parent(container);
    shuffleButton.parent(container);

    ascButton.size(150, 30);
    descButton.size(150, 30);
    shuffleButton.size(150, 30);

    ascButton.position(0, height + 10);
    descButton.position(160, height + 10);
    shuffleButton.position(320, height + 10);

    // Button event listeners
    

    shuffleButton.mousePressed(() => {
        shuffle(data, true);
    });
}