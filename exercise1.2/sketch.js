let deck = []; // Array to hold the deck of cards

async function setup() {
    createCanvas(800, 600);
    let deckInfo = await loadStrings("assets/deck.txt");
    await createDeck(deckInfo);
}

function draw() {
    background(50, 150, 50);

    // Display the cards in the deck
    for (let i = 0; i < deck.length; i++) {
        let card = deck[i];
        card.display((i % 12) * 60 + 30, (83 * floor(i / 12)) + 30); // Arrange cards in rows of 12
    }
}



/**
 * Creates a deck of cards from the provided card data.
 * @param {string[]} cards An array of strings representing the cards.
 */
async function createDeck(cards) {
    for (const card of cards) {
        let parts = card.split(",");

        let name = parts[0].trim();
        let suit = parts[2].trim();
        let value = parseInt(parts[1].trim());
        let imagePath = parts[3].trim();
        let imageObj = await loadImage("assets/" + imagePath);
        let cardObj = new Card(name, suit, value, imageObj);
        deck.push(cardObj);
    }
}

class Card {
    /**
     * Creates a new Card object.
     * @param {string} name The name of the card (e.g., "Ace of Spades").
     * @param {string} suit The suit of the card (e.g., "Spades").
     * @param {number} value The value of the card (e.g., 1, 13).
     * @param {Image} image The image of the card.
     */
    constructor(name, suit, value, image) {
        this.name = name;
        this.suit = suit;
        this.value = value;
        this.image = image;
    }

    /**
     * Displays the card at the specified position.
     * @param {number} x The x-coordinate where the card should be displayed.
     * @param {number} y The y-coordinate where the card should be displayed.
     */
    display(x, y) {
        image(this.image, x, y, 50, 73);
    }
}