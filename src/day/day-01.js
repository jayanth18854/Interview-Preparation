//Notes of closure , lexical scoping and IIFE

// Q1
const city = "Bengaluru";
function greet() { console.log("Hello from " + city); } //1st function 
function run() {
  const city = "Mumbai";
  greet();
} //2nd function
run(); //this is calling the 2nd function which is calling the 1st function. The output will be "Hello from Bengaluru" because the greet function uses the city variable from its own scope, which is "Bengaluru".
//this is called lexical scoping. The greet function has the ceess fro the global scope variable city which is "Bengaluru" and not the city variable inside the run function which is "Mumbai".but run() creaets the local variable city which is "Mumbai" but it is not accessible to the greet function because it is not in the same scope.




// Q2
const cityQ2 = "Bengaluru";

function greet() {
  console.log("Hello from " + cityQ2);
}

function run() {
  const city = "Mumbai";

  function greet() {
    console.log("Hello from " + city);
  }

  greet();
}

run();
greet();// The output of the code will be:
// Hello from Mumbai
// Hello from Bengaluru

// Explanation:
// When run() is called, it creates a local variable city with the value "Mumbai" and defines a new greet function that has access to this local city variable. Therefore, when greet() is called inside run(), it outputs "Hello from Mumbai".
// After run() is executed, the global greet function is called, which still has access to the global city variable with the value "Bengaluru". Therefore, it outputs "Hello from Bengaluru".



// Q3
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
//Yes! Using an IIFE (Immediately Invoked Function Expression).()()// calling the function immediately after defining it. This creates a new scope for each iteration of the loop, allowing us to capture the current value of i at that time. Here's how you can do it:
//OUTPUTI S:3 3 3 , AS THE setTimeout function is asynchronous and the loop completes before the callbacks are executed. By the time the callbacks are executed, the value of i is 3, which is why it logs 3 three times.



// Q3
function outer() {
  var x = 10;
  function inner() { return x; }
  x = 20;
  return outer();
}
console.log(outer()());
//output: 20// as the inner function has access to the variable x in the outer function's scope, and when outer() is called, it returns the inner function. When inner() is invoked, it returns the current value of x, which is 20 after it was updated in the outer function.


//Q4
function outer() {
  let count = 0;

  return function () {
    let count = 100;
    count++;
    console.log(count);
  };
}

const fn = outer();

fn();
fn();
fn();

//Ansewer: The output of the code will be:
// 101
// 101
// 101

//Q5 
function createBankAccount() {
  let balance = 1000;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },

    getBalance() {
      return balance;
    }
  };
}

const account = createBankAccount();

console.log(account.getBalance()); // 1000

account.deposit(500);

console.log(account.getBalance()); // 1500

console.log(account.balance); // undefined

// Real-world use:
// - Banking applications
// - Authentication modules
// - Managing private application state
// - Encapsulation
// Application	How closures help
// Debouncing	Remember timer
// React	Retain render variables in callbacks
// Event listeners	Remember local state
// Private variables	Protect internal data
// Function factories	Remember configuration
// Throttling	Remember previous execution time


//Q6
function createSearch() {
  let count = 0;

  return function search() {
    count++;

    console.log("API calls:", count);
  };
}

const search1 = createSearch();
const search2 = createSearch();

search1();
search1();
search2();
search1();
search2();
//The out put is. : 1 2 1 3 2\

//Coding Exercise 

function makeCounter(){
  let count = 0 ;
  return function(){
    count++; 
    return count;
  }
}

const a = makeCounter();
const b = makeCounter();
console.log(a() , a() ,b());
//The output is clear the closure created the lexical scopt for eah variable 
//the out put will be 1 2 1


function once(fn) {
 let hasBeenCalled = false;
 let result = true;
 return function(...args) {
   if (!hasBeenCalled) {
     result = fn(...args);
     hasBeenCalled = true;
   }
   return result;
 };
}

const init = once(() => { console.log("initialising..."); return 42; });
console.log(init()); // logs "initialising..." then 42
console.log(init()); // just 42 // two sepraet insitzializations , two sepraet arguments

