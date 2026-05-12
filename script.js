
function clearDisplay(){
document.getElementById("display").value="0";
}

let expression="";
let operator="";

function pressNumber(num){
  document.getElementById("display").value +=num;
  expression +=num;
  document.getElementById("display").value = expression;


}
function pressOperator(op){
  expression+=op;
  document.getElementById("display").value = expression;

}
function calculate() {
  let result = eval(expression);
  document.getElementById("display").value = result;
 expression = "";   
}
