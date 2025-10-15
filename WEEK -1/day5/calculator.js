function cal(num1,operator,num2){
    switch (operator) {
        case "+":
            console.log(num1+num2);
            break;
        case "-":
            console.log(num1-num2);
            break;
        case "*":
            console.log(num1*num2);
            break;
        case "/":
            console.log(num1/num2);
            break;
        case "%":
            console.log(num1%num2);
            break;
        case "**":
            console.log(num1**num2);
            break;
        default:
            console.log("invalid input");
            
            break;
    }
    
    
}
cal(1,"+",2)



//function  expression
const calculate=function cal(num1,operator,num2){
    switch (operator) {
        case "+":
            console.log(num1+num2);
            break;
        case "-":
            console.log(num1-num2);
            break;
        case "*":
            console.log(num1*num2);
            break;
        case "/":
            console.log(num1/num2);
            break;
        case "%":
            console.log(num1%num2);
            break;
        case "**":
            console.log(num1**num2);
            break;
        default:
            console.log("invalid input");
            
            break;
    }
    
    
}
calculate(1,"+",2)