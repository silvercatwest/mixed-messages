// they need to be in alphabetical order
const pronouns = ['he', 'she', 'they'];
const colors = ['black', 'blue', 'brown', 'red', 'white'];
const bodyOutfits = ['blazer', 'coat', 'jacket', 'jumper', 'shirt'];
const leggings = ['dress', 'jeans', 'shorts', 'skirt', 'trousers'];

function generateOutfit(pronoun, bodyColor, bodyOutfit, leggingsColor, leggings) {
    let opening;
    switch(pronoun) {
        case 'he':
            opening = 'He wears';
            break;
        case 'she':
            opening = 'She wears';
            break;
        case 'they':
            opening = 'They wear';
    }
    console.log(`${opening} a ${bodyColor} ${bodyOutfit} and ${leggingsColor} ${leggings}`);
}
function generateRandom(arr) {
    const randomIndex = Math.floor(Math.random() * arr.length);
    return arr[randomIndex];
}

pronoun = generateRandom(pronouns);
body_color = generateRandom(colors);
body_outfit = generateRandom(bodyOutfits)