//Declare var in function
function varInsideFunction(){
    var insideFuncVar = 10;
    console.log(insideFuncVar);
}
varInsideFunction();


//Declare var prior to function
var priorFuncVar = 10;
function varPriorFunction(){
    console.log(priorFuncVar);
}
varPriorFunction();

//Declare let in block
if(true){
    let letInsideBlock = "let inside block"
    console.log(letInsideBlock)
}


//Declare let prior to block
let letOutsideBlock = "let outside block"
if(true){
    console.log(letOutsideBlock)
}

//Declare const in block
if(true){
    const constInsideBlock = "let const block"
    console.log(constInsideBlock)
}


//Declare const prior to block

let constOutsideBlock = "const outside block"
if(true){
    console.log(constOutsideBlock)
}

let undef;
console.log(typeof undef);