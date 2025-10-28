// //WAP for swapping without 3rd variable
function swapnum1(a,b){
console.log("Before swapping: a =", a, ", b =", b); 
a=a^b;
b=a^b;
a=a^b;

console.log("a =",a,"b=",b);

}
swapnum1(100,200)


function swapnum2(a,b){
    a=a+b;
    b=a-b;  
    a=a-b;
    console.log("a =",a,"b=",b);
    
}
swapnum2(300,400)



