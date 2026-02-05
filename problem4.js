// Test Case 1:
const prices = { rice: 70, oil: 180, egg: 12, sugar: 90 };
const items = ["egg", "egg", "rice", "oil", "egg", "sugar"];

// Test Case 2:
const prices0 = { pen: 10, book: 50 };
const items0 = ["pen", "pen", "book", "pen"];
// Function:
function calcBill(prices, items){
    finalObject = {
        total : 0,
        itemCount : {}
    }
    // Item Appear Counting:
    for (const item of items){
        const keys = Object.keys(finalObject.itemCount);
        if(keys.includes(item)){
            finalObject.itemCount[item]++;   
        }
        else{
            finalObject.itemCount[item] = 1;
        }
    }
    // Counting Total:
    const key2 = Object.keys(prices);
    for (const item of items){
        if(key2.includes(item)){
            finalObject.total += prices[item];
        }
    }
    return finalObject;
}
// Testing:
const totalBill = calcBill(prices, items);
console.log(totalBill);
const totalBill0 = calcBill(prices0, items0);
console.log(totalBill0);