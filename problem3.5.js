const testCase1 = "helloWorld";
const testCase2 = "Hello123";

function checkPassword(password) {
    let finalObject = {
        valid : true,
        reasons : []
    }
    if (password.length < 8) {
        finalObject.valid = false;
        finalObject.reasons.pop();
        finalObject.reasons.push("Password Must be in 8 digit or more");
    } 
    if(!(/[0-9]/.test(password))){
        finalObject.valid = false;
        finalObject.reasons.pop();
        finalObject.reasons.push("missing number");
    }
    if(!/[A-Z]/.test(password)){
        finalObject.valid = false;
        finalObject.reasons.pop();
        finalObject.reasons.push("Must contain atleast 1 Uppercase later");
    }
    if(password.includes(' ')){
        finalObject.valid = false;
        finalObject.reasons.pop();
        finalObject.reasons.push("Must not contain spaces");
    }

    return finalObject;

}
const testOutput1 = checkPassword(testCase1);
console.log(testOutput1);
const testOutput2 = checkPassword(testCase2);
console.log(testOutput2);
