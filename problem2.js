const marksSub = { math: 78, english: 65, physics: 88, bangla: 55 }
const marksSub2 = { ict: 90, biology: 90, chemistry: 70 };
function analyzeMarks(marksObj) {
    let finalObject = {
        total : 0,
        average : 0,
        highest : '',
        lowest : '',
    }
    let highestMark = 0;
    let lowestMark = 100;
    const numberArray = (Object.values(marksObj));
    // Total Marks Logic:
    for(const keys in marksObj){
        finalObject.total += marksObj[keys]; 
    }
    // Avg Marks Logic:
    for(const keys in marksObj){
        finalObject.average = (finalObject.total / Object.keys(marksObj).length).toFixed(2); 
    }
    //Highest Marks Logic:
    for (const number of numberArray){
        if(number > highestMark) {
            highestMark = number;
        }
    }
    for (const keys in marksObj) {
        if (marksObj[keys] === highestMark) {
            if(finalObject.highest !== ''){
                continue;
            }
            else{
              finalObject.highest = keys;  
            }  
        }
    }
    //Lowest Marks Logic:
    for (const number of numberArray){
        if(number < lowestMark) {
            lowestMark = number;
        }
    }
    for (const keys in marksObj) {
        if (marksObj[keys] === lowestMark) {
            finalObject.lowest = keys;
        }
    }

    return finalObject;

}
let marksFinal = analyzeMarks(marksSub);
console.log(marksFinal);
let marksFinal2 = analyzeMarks(marksSub2);
console.log(marksFinal2);