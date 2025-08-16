// CALCULATOR PROGRAM
const inputDisplay = document.getElementById("inputDisplay");
const resultDisplay = document.getElementById("resultDisplay");

function appendToDisplay(input){
    inputDisplay.innerText += input;
    resultDisplay.innerText ="";
}
function appendToDisplay(input) {
  if ( inputDisplay.innerText.length < 22) 
    { 
     inputDisplay.innerText += input;
    }
}

function clearDisplay(){
   inputDisplay.innerText ="";
   resultDisplay.innerText =""; 
}

function calculate(){
    try {
        const expression = inputDisplay.innerText;
        const result = eval(expression);
        resultDisplay.innerText = result;
    } catch (error) {
        resultDisplay.innerText = "Error";
    }
}

 function calculateTrig(input){
    inputDisplay.innerText += input;
    resultDisplay.innerText ="";
 }

function deleteLast() {
  let innerText= inputDisplay.innerText;

  const functions = ["sin(", "cos(", "tan("];

  for (const func of functions) {
    if (innerText.endsWith(func)) 
      {
      innerText = innerText.slice(0, innerText.length - func.length);
      inputDisplay.innerText = innerText;
      return; 
      }
  }

   inputDisplay.innerText = innerText.slice(0, -1);
}
function calculatePercentage(input) {
  inputDisplay.innerText +=input;
 let expression = inputDisplay.innerText;
 expression = expression.replace(/(\d+)%/g,"($1/100)");
 try{
  const result = eval(expression)
  resultDisplay.innerText = result;
 }
 catch (e){
  resultDisplay.innerText = "Error";
 }
}
