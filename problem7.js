// Test Cases:
const text1 = "JavaScript is fun to learn";
const text2 = " I am OK ";

// Logic Function:
function textStats(text) {
    let statObject = {
        characters : 0,
        words : 0,
        vowels : 0,
        consonants : 0
    }
    // Character Counting:
    const slicedText = text.replace(/\s/g, '');
    console.log(slicedText);
    for(const ch of slicedText) {
        statObject.characters += 1;
    }

    // Words Counting:
    const splittedText = text.trim().split(' ');
    for (const word of splittedText) {
        statObject.words += 1;
    }

    // Vowels and Consonants Count:
    for(const ch of slicedText.toLowerCase()){
        if(ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            statObject.vowels += 1;
        }
        else{
            statObject.consonants += 1;
        }
    }
    return statObject;
}

//Testing:
console.log(textStats(text1));
console.log(textStats(text2));