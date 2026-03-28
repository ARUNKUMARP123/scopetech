function isPrime(n) {
  if (n == 0) return false;

  if (n == 1) return true;
  for (let i = 2; i <= n; i++) {
    if (n % i == 0) {
        console.log(i)
    }
    
  }
}
console.log(isPrime(10));
