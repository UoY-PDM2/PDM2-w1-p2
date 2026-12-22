let searchDeck = [];
let drawPile = [];
let foundCards = [];

const gameState = {
    START: "START",
    MEMORISE: "MEMORISE",
    GUESS: "GUESS",
    GAME_OVER: "GAME_OVER"
}

let currentState = gameState.START; 

async function setup() {
    createCanvas(800, 600);
    let deckInfo = await loadStrings("assets/deck.txt");
    await createDecks(deckInfo);
}

function draw() {
    background(50, 150, 50);
    showInstructions();

    // Display the cards in the search deck
    for (let i = 0; i < searchDeck.length; i++) {
        searchDeck[i].display();
    }

    // Display the cards in the draw pile
    for (let i = drawPile.length - 1; i >= 0; i--) {
        drawPile[i].display();
    }

    // Display the found cards
    for (let i = 0; i < foundCards.length; i++) {
        foundCards[i].display();
    }

    if (currentState === gameState.GAME_OVER) {
        fill(255);
        textSize(32);
        textAlign(CENTER, CENTER);
        text("All done!", width / 2, height / 2);
    }
}

function mousePressed() {
    if (currentState === gameState.GUESS) {
        // Turn over the clicked card
        for (let i = 0; i < searchDeck.length; i++) {
            let card = searchDeck[i];
            if (card.isMouseOver(mouseX, mouseY)) {
                card.isFaceUp = true; // Turn over the clicked card
                if (isMatchingCard(card, drawPile[0])) {
                    foundCards.push(card); // Add to found cards
                    card.x = 700; // Move to the found cards area
                    card.y = 500;
                    drawPile.shift(); // Remove the top card from the draw pile
                    searchDeck.splice(i, 1); // Remove the card from the search deck
                    startMemorising(); // Start memorising the next card
                    if (drawPile.length === 0) {
                        currentState = gameState.GAME_OVER; // Game over if no more cards in the draw pile
                    }
                }
            }
        }
    }
}

/**
 * Checks if the clicked card matches the top card of the draw pile.
 * @param {Card} clickedCard 
 * @param {Card} topDrawCard 
 * @returns {boolean} True if the cards match, false otherwise.
 */
function isMatchingCard(clickedCard, topDrawCard) {
    return clickedCard === topDrawCard;
}

function keyPressed() {
    if (currentState === gameState.START) {
        startMemorising();
    } else if (currentState === gameState.MEMORISE) {
        startGuessing();
    }
}

/**
 * Starts the memorisation phase by turning over all cards in the search deck and changing the game state to MEMORISE.
 */
function startMemorising() {
    currentState = gameState.MEMORISE;
    for (const card of searchDeck) {
        card.isFaceUp = true; // Turn over all cards in the search deck
    }
}


/**
 * Starts the guessing phase by turning over the top card of the draw pile and changing the game state to GUESS.
 */
function startGuessing() {
    currentState = gameState.GUESS;
    drawPile[0].isFaceUp = true; // Turn over the top card of the draw pile
    for (const card of searchDeck) {
        card.isFaceUp = false; // Turn over all cards in the search deck
    }
}

/**
 * Creates both the search deck and the draw pile of cards from the provided card data.
 * @param {string[]} cards An array of strings representing the cards.
 */
async function createDecks(cards) {
    for (const card of cards) {
        let parts = card.split(",");

        let name = parts[0].trim();
        let suit = parts[2].trim();
        let value = parseInt(parts[1].trim());
        let imagePath = parts[3].trim();
        let imageObj = await loadImage("assets/" + imagePath);
        // Position all in the draw pile initially, will put the search deck in place after shuffling
        let cardObj = new Card(name, suit, value, imageObj, width / 2 - 25, 500);
        drawPile.push(cardObj);
        searchDeck.push(cardObj);
    }
    shuffle(drawPile, true);
    shuffle(searchDeck, true);
    // Lay out the search deck
    for (let i = 0; i < searchDeck.length; i++) {
        searchDeck[i].x = (i % 12) * 60 + 30;
        searchDeck[i].y = (83 * floor(i / 12)) + 30;
    }
}

/**
 * Displays instructions based on the current game state.
 */
function showInstructions() {
    noStroke();
    fill(255);
    textSize(20);
    textAlign(LEFT, TOP);
    switch (currentState) {
        case gameState.START:
            text("Match all the cards!\nPress any key to start.", 30, 500);
            break;
        case gameState.MEMORISE:
            text("Memorise the cards!\nPress any key to start guessing.", 30, 500);
            break;
        case gameState.GUESS:
            text("Click on the matching card!", 30, 500);
            break;
    }
}

class Card {

    /**
     * Creates a new Card object.
     * @param {string} name The name of the card (e.g., "Ace of Spades").
     * @param {string} suit The suit of the card (e.g., "Spades").
     * @param {number} value The value of the card (e.g., 1, 13).
     * @param {Image} image The image of the card.
     * @param {number} x The x-coordinate where the card should be displayed.
     * @param {number} y The y-coordinate where the card should be displayed.
     */
    constructor(name, suit, value, image, x, y) {
        this.name = name;
        this.suit = suit;
        this.value = value;
        this.image = image;
        this.x = x;
        this.y = y;
        this.isFaceUp = false; // Indicates whether the card is face up or face down
    }

    /**
     * Displays the card at the specified position.
     */
    display() {
        if (this.isFaceUp) {
            image(this.image, this.x, this.y, 50, 73);
        } else {
            stroke(255);
            strokeWeight(6);
            fill(255, 0, 0);
            rect(this.x + 3, this.y + 3, 44, 67);
        }
    }

    /**
     * Checks if the mouse is over the card.
     * @param {*} x The x-coordinate of the mouse.
     * @param {*} y The y-coordinate of the mouse.
     * @returns {boolean} True if the mouse is over the card, false otherwise.
     */
    isMouseOver(x, y) {
        return x > this.x && x < this.x + 50 && y > this.y && y < this.y + 73;
    }
}