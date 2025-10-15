export function cal(num1,operator,num2){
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
