//Q!
// memoize(fn) caches results by argument. Hint: use a Map inside the closure.

function memorize(fn){
 const cache = new Map();
 return function(...args){
    const key = JSON.stringify(args);
    if(cache.has(key)){
        return cache.get(key);
    }
    const result =fn(...args);
    cache.set(key,result);
    return result;

}
}

const slowSquare = (a, b) => { console.log("computing..."); return a + b; };
const fast = memorize(slowSquare);
fast(5, 10); // logs "computing...", returns 15
fast(5, 10); // returns 15, no log

//Q2
// createBankAccount(initial) returns { deposit(n), withdraw(n), getBalance() }. Test account.balance = 999 and confirm it changes nothing. withdraw must refuse to go below 0.

function createBankAccount(initial) {
    let balance = initial;
    return {
        deposit(n){
            balance = balance + n;
            return balance;
        },
        withdraw(n){
            if(balance - n >=0)
          {
            balance = balance - n;
          }},
          getBalance(){
            return balance;
        }
    }
}