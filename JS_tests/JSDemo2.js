/*
Function in JavaScript is a block of code designed to perform a particular task. It is executed when "something" invokes it (calls it). Functions are one of the fundamental building blocks in JavaScript. They allow you to encapsulate code for reuse and organization.

function greet(name) {         // Parameter 'name' is a placeholder for the value that will be passed when the function is called.
    console.log("Hello, " + name + "!"); 
}

greet("Alice");  //Calling the function 'greet' with the argument "Alice".
// Output: Hello, Alice!      

console.log(greet); 
// Output: [Function: greet]

-------------------------------------------------------------------------
Return Parameter in JavaScript:
A return parameter in JavaScript is a value that a function sends back to the caller after it has finished executing. The return statement is used to specify the value that should be returned from the function.

function add(a, b) {
    return a + b;  // The function returns the sum of 'a' and 'b'.

}    

let result=add(209, 234);  // Calling the function 'add' with arguments 209 and 234, and storing the result in the variable 'result'.
console.log(result);  // Output: 443

--------------------------------------------------------------------------

Default Parameter in JavaScript:
A default parameter in JavaScript is a parameter that has a default value assigned to it. If the caller does not provide a value for that parameter, the default value will be used.

function cal(a, b, c=10) {   // 'c' is a default parameter with a default value of 10.
 return a + b + c;  // The function returns the sum of 'a', 'b', and 'c'.   
}

let result1=cal(12,12,12); // Calling the function 'cal' with arguments 12, 12, and 12. The default value of 'c' is overridden by the provided argument.     
console.log("Without default value: " + result1); // Output: 36

let result2=cal(12,12); // Calling the function 'cal' with arguments 12 and 12. The default value of 'c' (which is 10) will be used since it is not provided in the call.   
console.log("With default value: " + result2); // Output: 34


--------------------------------------------------------------------------
// Constant Function Expression in JavaScript:
const div=function(a, b) {  // This is a function expression where an anonymous function is assigned to the constant variable 'div'.
    return a / b;  // The function returns the result of dividing 'a' by 'b'.
}   

let result3=div(12, 3); // Calling the function 'div' with arguments 12 and 3, and storing the result in the variable 'result3'.
console.log("Division result: " + result3); // Output: 4
-----------------------------------------------------------------------------------------------------------------------

Arrow Function in JavaScript:
An arrow function in JavaScript is a concise way to write functions. It uses the "=>" syntax and does not have its own "this" context, making it particularly useful for certain situations like callbacks.

const mul=(name) => console.log("Hello" +name);   // This is an arrow function that takes two parameters 'a' and 'b'.
mul(" Alice"); // Calling the arrow function 'mul' with the argument " Alice".
----------------------------------------
let cal1=(x,y) => x*y;  // This is an arrow function that takes two parameters 'x' and 'y' and returns their product.
console.log(cal1(23,10)); // Calling the arrow function 'cal1' with arguments 23 and 10, and logging the result to the console.

----------------------------------------
let isOdd=(num) => {
    
    if(num % 2 !== 0) {
        return true;
    } else {
        return false;
    }
};

console.log(isOdd(23)); // Calling the arrow function 'isOdd' with the argument 23, and logging the result to the console. Output: true
-----------------------------------------------------------------------------------------------------------------------------------------
Callback Function in JavaScript:
A callback function in JavaScript is a function that is passed as an argument to another function and is executed after some operation has been completed. It allows you to handle asynchronous operations and is commonly used in event handling, timers, and asynchronous programming.    


Synchronous callback function-
In a synchronous callback function, the callback is executed immediately after the current function finishes its execution. The code will wait for the callback to complete before moving on to the next line of code.

Asynchronous callback function-
In an asynchronous callback function, the callback is executed after a certain event or condition is met, such as a timer or an API response. The code does not wait for the callback to complete and continues executing the next lines of code.   


function callbackfunction(name, Greeting){
    console.log("Hi", name);
    console.log("Inside the callback function 'callbackfunction'."); // Logging a message to indicate that we are inside the 'callbackfunction'.    greeting();                    // Calling the callback function 'greeting' with the argument "Hello, World!".
    greeting("Abhishtha");
}

function greeting(name) {
    console.log("Hello", name);                        // Logging the message to the console.


callbackfunction("Abhijit", greeting);  // Calling the function 'callbackfunction' and passing the 'greeting' function as an argument.
}
----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
Asynchronous callback function-
In an asynchronous callback function, the callback is executed after a certain event or condition is met, such as a timer or an API response. The code does not wait for the callback to complete and continues executing the next lines of code.   

function callbackfunction(name, Greeting){
    console.log("Hi", name);
    console.log("Inside the callback function 'callbackfunction'.");
    setTimeout(() => {                      // Using setTimeout to simulate an asynchronous operation. The callback function will be executed after a delay of 2000 milliseconds (2 seconds).
        greeting("Abhishtha");                // Calling the callback function 'greeting' with the argument "Abhishtha" after the delay.
    }, 2000);
}  
    
async function fetchData() {
    console.log("Async Function----> Fetching data...");
    await
    console.log("Title of the page: ");

}

fetchData();
Output:
Async Function----> Fetching data...
Title of the page:  
---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 Constructor Function in JavaScript:
A constructor function in JavaScript is a special type of function that is used to create and initialize objects. It is typically defined with a capitalized name to distinguish it from regular functions. When called with the "new" keyword, a constructor function creates a new object and sets the "this" keyword to refer to that object.    


function player(name, age) {       // This is a constructor function named 'Person' that takes two parameters: 'name' and 'age'.
this.name=name;                    // The 'this' keyword refers to the new object being created, and we assign the 'name' parameter to the 'name' property of that object.
this.age=age;                      // Similarly, we assign the 'age' parameter to the 'age' property of the new object.

}
let player=new player("Abhijit", 23); // Creating a new instance of the 'player' constructor function and passing the arguments "Abhijit" and 23. The new object is stored in the variable 'player'.
console.log(player.name);
console.log(player.age);

// Promise Function in Javascript-

// Creating a new Promise object. The Promise constructor takes a function as an argument, which has two parameters: 'resolve' and 'reject'.
let promise=new Promise((resolve, reject) =>{  
    let resp=math.round(Math.random());  // Generating a random number between 0 and 1, rounding it to the nearest integer (0 or 1), and storing it in the variable 'resp'.
    if(resp=="Success"){
        resolve();
    }else{
        reject();
    }

    resolve();
    reject();
} 
)
promise.then(() => {console.log("Promise resolved successfully.")},()=>{console.log("Promise rejected.")})

----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
JavaScript Template Literals-   



name="Abhijit";
x=10, y=20;
console.log("Hello", name, ", How are you?");  // Output: Abhijit How are you?

console.log(`Hello ${name}, how are you?`);

console.log(`The sum of ${x} and ${y} is ${x+y}.`);
---------------------------------------------------------------------------------------------------------------------------------

Destructuring Assignment in JavaScript:
Destructuring assignment in JavaScript is a convenient way to extract values from arrays or properties from objects and assign them to variables. It allows you to unpack values from arrays or objects into distinct variables in a more concise and readable way.

Array Destructuring: Extracting values from an array and assigning them to variables.



const arr=["A","B","C"];

const [arr1, arr2] = arr;
console.log(arr1,"", arr2);         // Output: A B
console.log(arr);              // Output: ["A", "B", "C"]);

const obj={name:"Abhijit", age:23, city:"Pune"};
let {name, age} = obj;        // Object destructuring to extract 'name' and 'age' properties from the 'obj' object and assign them to variables with the same names.
console.log(name,"", age);         // Output: Abhijit 23
--------------------------------------------------------------------------------------------------------------------------------

Rest Array Destructuring in JavaScript:
Rest array destructuring allows you to extract values from an array and assign them to variables, while also collecting the remaining values into a new array using the rest operator (...).

const arr=["A","B","C","D","E"];
const [arr1, arr2, ...rest] = arr;
console.log(arr1,"", arr2);         // Output: A B
console.log(rest);              // Output: ["C", "D", "E"]

-----------------------------------------------------------------------------------------------------------------------------------
Spread Array Destructuring in JavaScript: 
Merging two arrays into a single array using the spread operator (...).

const a1={Name:"Abhijit", Age:33};
const a2={Address:"Mumbai", Email:"abhijitkp@gmail.com"}

let newa={...a1, ...a2};  // Using the spread operator to merge the properties of 'a1' and 'a2' into a new object 'newa'.
console.log(newa);  // Output: { Name: 'Abhijit', Age: 23, Address: 'Mumbai', Email: '

const b1={Name:"Abhijit", Age:27};
const b2={Address:"Mumbai", Email:"abhijitkp@gmail.com", Name:"Abhishtha"};

let newb={...b1, ...b2};  // Using the spread operator to merge the properties of 'b1' and 'b2' into a new object 'newb'. If there are duplicate keys, the value from the last object will overwrite the previous one.
console.log(newb);  // Output: { Name: 'Abhishtha', Age: 23, Address: 'Mumbai', Email: 'abhijitkp@gmail.com' }

-------------------------------------------------------------------------------------------------------------------------

function add(...num){
  let sum=0;
  for(n of num)
    sum+=n;

  //console.log("Sum:", sum);
  return sum;
}

let r1=add(200,300);
let r2=add(200,300,400);

console.log("2 Arguments:", r1);  // Output: Sum: 5
console.log("3 Arguments:", r2);  // Output: Sum: 9

----------------------------------------------------------------------------------------------------------------------------

*/





































































































