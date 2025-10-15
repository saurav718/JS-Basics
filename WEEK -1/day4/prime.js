// function isPrime(num) {
//   if (num <= 1) {
//      console.log(not_prime); 
//   }
    
//   if (num === 2) {
//      console.log(prime_number)
//     }

//   for (let i = 2; i <= Math.sqrt(num); i ++) {
//     if (num % i === 0) return false;
//   }
//   return true;
// }

// console.log(isPrime(1));  // 
// console.log(isPrime(2));  // 
// console.log(isPrime(13)); // 
// console.log(isPrime(15)); //

function Prime(num){
var count=0;

        for (let index =1 ; index < num; index++) {
            if(num%2==0){
                count++;
            }
            
        }
        if(count==0){
            console.log("prime number");
            
        }else{
            console.log("nort prime");
            
        }
}
Prime(6)