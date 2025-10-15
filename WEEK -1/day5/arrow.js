const mul=(a)=> a*a;//inplecit return because no return keyword and curly braces
console.log(mul(5));

const add=(a,b,c)=> a+b+c;
console.log(add(2,3,4));

const greet=(name)=>{
    console.log(`hello ${name}`);  
}
console.log("situ");

//swapping two variable without third variable
let a = 2;
let b = 3;

const swap = (a, b) => {
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    return [a, b]; // return array
}

[a, b] = swap(a, b);

console.log(a, b); // 3 2 ✅


const sum=(a,b)=> a+b
console.log(sum(2,3));

//addition of two numbers without arguments
let p=9;
let q=10;
const  s=()=>p+q
console.log(s(p,q));

//subtraction of two numbers without arguments use
const  sub=(...args)=>args[0]-args[1]
console.log(sub(10,5));

//
let v=10
{   
    console.log("Outer core");
    {   
        console.log("Inner core");
        {
            console.log("Inner core");    
        }
    }
}