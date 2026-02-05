const arr1 = [5, 3, 5, 2, 3, 9, 2, 7];
const arr2 = [1, 1, 1, 1];

function removeDuplicates(arr){
    let newArray = [];
    for (const values of arr) {
        if(newArray.includes(values)){
            continue;
        }
        else{
            newArray.push(values);
        }
    }

    return newArray;
}

const finalArr = removeDuplicates(arr1);
console.log(finalArr);
const finalArr2 = removeDuplicates(arr2);
console.log(finalArr2);