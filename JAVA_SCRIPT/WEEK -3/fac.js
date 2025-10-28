// function fac(data){
//     if(data==0 || data==1){
//         return 1;
//     }
//     for(i=data-1;i>=1;i--){
//         data=data*i;

//     }
//     console.log(data);
    

// }
// fac(15)

// function fac(data){
//     if(data==0 || data==1){
//         return 1;
//     }
//      return data*fac(data - 1)
    

// }
// console.log(fac(15))

// function fib(d){
//     let f=[0,1]
//     for(let i=2;i<d;i++){
//         fib[i]=fib[i-1]+fib[i-2];    
//     }
//     return f;
// }
// console.log(fib(8))

function fib(data){
    if(data==0 || data==1){
        return 1;
    }
     return fib(data-1)+fib(data-2)
    

}
console.log(fib(15))