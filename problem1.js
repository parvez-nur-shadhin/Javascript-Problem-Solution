const sentence = "I love JS and I love coding and JS is fun";
const sentence0 = " Hello hello HELLO ";
function wordFrequency(sentence) {
    let wordCount = {};
    let sentenceArray = sentence.toLowerCase().trim().split(' ');
    for (const word of sentenceArray) {
        if (wordCount.hasOwnProperty(word)){
            wordCount[word]++;
        }
        else{
            wordCount[word] = 1;
        }
    }
    return wordCount;
}
let wordFreq = wordFrequency(sentence);
console.log(wordFreq);
let wordFreq0 = wordFrequency(sentence0);
console.log(wordFreq0);