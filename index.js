import * as fs from 'fs';
import { say } from 'cowsay';

console.log('choo choo!');

// Generate a string using the cowsay module
const output =cowsay.say({ text: 'mooooo' });
console.log(output);

// Define words to be written to a file
const words = ['unicorn', 'cupcake', 'rainbow', 'kitten'];
const wordsOutput = words.join('\n');

fs.writeFile = function (txt, wordsOutput, fileWritten) {
    
};
// Write the generated content to words.txt
fs.writeFile('words.txt', wordsOutput, fileWritten);

// Callback function to execute after the file is written
function fileWritten() {
    console.log('file written!');
}