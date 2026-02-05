const testCase1 = "helloWorld";
const testCase2 = "Hello123";

function checkPassword(password) {
    let finalObject = {
        valid : true,
        reasons : []
    }
    if (password.length >= 8){
        if(/[0-9]/.test(password)) {
            if(/[A-Z]/.test(password)){
                if(!password.includes(' ')){
                    return finalObject;
                }
                else{
                    finalObject.valid = false;
                    finalObject.reasons.push("[Must not contain spaces]");
                    return finalObject;
                }
            }
            else {
                finalObject.valid = false;
                finalObject.reasons.push("Must Contain at least 1 UpperCase letter");
                return finalObject;
            }
        }
        else {
            finalObject.valid = false;
            finalObject.reasons.push("missing number");
            return finalObject;
        }
    }
    else {
        finalObject.reasons.push("Password must be in 8 letters of more");
        return finalObject;
    }

}
const testOutput1 = checkPassword(testCase1);
console.log(testOutput1);
const testOutput2 = checkPassword(testCase2);
console.log(testOutput2);
