// they need to be in alphabetical order
const arrPronouns = ['he', 'she', 'they'];
const arrColors = ['black', 'blue', 'brown', 'red', 'white'];
const arrBodyOutfits = ['blazer', 'coat', 'jacket', 'jumper', 'shirt'];
const arrLeggings = ['dress', 'jeans', 'shorts', 'skirt', 'trousers'];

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

const pronoun = generateRandom(arrPronouns);
const body_color = generateRandom(arrColors);
const body_outfit = generateRandom(arrBodyOutfits);
const leggings_color = generateRandom(arrColors);
const leggings = generateRandom(arrLeggings);

generateOutfit(pronoun, body_color, body_outfit, leggings_color, leggings);