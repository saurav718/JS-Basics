function isPrime(num) {
  if (num <= 1) {
     console.log(not_prime); 
  }
    
  if (num === 2) {
     console.log(prime_number)
    }

  for (let i = 2; i <= Math.sqrt(num); i ++) {
    if (num % i === 0) return false;
  }
  return true;
}
isPrime(6)