//Test Case 1:
const phonebook = { rahim: "0181", karim: "0172", rafi: "0193" };
const prefix = "ra";
// Test Case 2:
const phonebook2 = { mina: "013", mim: "014", rina: "015" };
const prefix2 = "mi";



function searchByPrefix(phonebook, prefix){
    let finalArray = [];

    let keys = Object.keys(phonebook);
    for (const key of keys) {
        if(key.startsWith(prefix)) {
            finalArray.push(key);
        }
    }
    return finalArray;
}

// Testing:
let Output1 = searchByPrefix(phonebook, prefix);
console.log(Output1);
let Output2 = searchByPrefix(phonebook2, prefix2);
console.log(Output2);