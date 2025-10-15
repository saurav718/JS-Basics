function swapnum2(a,b){
    a=a+b;
    b=a-b;  
    a=a-b;
    console.log("a =",a,"b=",b);
    
}

swapnum2(10,20)



function swwap(a,b){
    return[a,b]=[b,a]
}
console.log(swwap(30,40))