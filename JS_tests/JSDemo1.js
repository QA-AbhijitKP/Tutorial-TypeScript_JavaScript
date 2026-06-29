/*
console.log("Hello, World!");

-------------------------------------------------------------------------------------------------------------

var a=23;
console.log(a); 

O/p: 23

var a=45  ;                       // Redeclaration of variable 'a' is allowed in JavaScript
console.log(a); 

O/p: 45

var a; a=100;                            // Reassignment of variable 'a' is allowed in JavaScript
console.log(a);

O/p: 100    

--------------------------------------------------------------------------------------------------------------

let b=23;
console.log(b);

let b=56                             //declaration of variable 'b' is not allowed in JavaScript   
console.log(b);

b=56 
console.log(b);                     // Reassignment of variable 'b' is allowed in JavaScript 

---------------------------------------------------------------------------------------------- 


const c=23;
console.log(c);

c=45;                             // Reassignment of variable 'c' is not allowed in JavaScript
console.log(c);

--------------------------------------------------------------------------------------------
Data Types in JavaScript:

1. Primitive Data Types:
   a. Number: Represents numeric values (e.g., 42, 3.14).y
   let age = 30; // Number
   console.log("Age:", age, typeof (age));
   Output: Age: 30 number

   b. String: Represents sequences of characters (e.g., "Hello", 'World'). 
   let name = "Alice"; // String
   console.log("Name:", name, typeof (name));
    Output: Name: Alice string

    c. Boolean: Represents logical values (true or false).
    let isStudent = true; // Boolean    
    console.log("Is Student:", isStudent, typeof (isStudent));
    Output: Is Student: true boolean

    d. Null: Represents the intentional absence of any object value (null).  
    let address = null; // Null
    console.log("Address:", address, typeof (address));
    Output: Address: null object

    e. Undefined: Represents a variable that has been declared but has not been assigned a value (undefined).
    let phoneNumber; // Undefined
    console.log("Phone Number:", phoneNumber, typeof (phoneNumber));
    Output: Phone Number: undefined undefined

    f. Symbol: Represents a unique identifier (introduced in ES6). 
     let sym = Symbol('unique');
    console.log("Symbol:", sym, typeof (sym));
     // Output: Symbol: Symbol(unique) symbol   
    

2. Non-Primitive Data Types:
   a. Object: Represents a collection of properties and methods (e.g., { name: "Alice", age: 30 }).
    let QA = {
    name: "Abhijit Patil",
    age: 34,
    isStudent: true
    };
   
    console.log("QA Info:", QA);

    Output: 
    QA Info: { name: 'Abhijit Patil', age: 34, isStudent: true }
   
   
   b. Array: Represents an ordered list of values (e.g., [1, 2, 3, "Hello"]).
   let defence = ["Army", "Navy", "Air Force"];
   console.log(defence);
   
   Output: 
   [ 'Army', 'Navy', 'Air Force' ]


   c. Function: Represents reusable blocks of code that can be called with arguments (e.g., function greet() { console.log("Hello!"); }). 
   let fn = function greet() {
    return "Hello!";
};
  console.log(fn());  

  Output: Hello!
---------------------------------------------------------------------------------------------------------------------------

  Unary Operator: An operator that takes only one operand and performs an operation on it. Examples include:    
    - Increment (++) and Decrement (--): Used to increase or decrease a variable's value by 1.

let x = 5;
console.log(x); O/p: 5

console.log(x++); O/p: 5 (Post-increment: returns the value before incrementing)

console.log(x--); O/p: 6 (Post-decrement: returns the value before decrementing)

console.log(--x); O/p: 5 (Pre-decrement: decrements the value before returning it) 

console.log(++x); O/p: 6 (Pre-increment: increments the value before returning it)
--------------------------------------------------------------------------------------------

// Assignment Operators: Used to assign values to variables. Examples include:
let y = 10;
console.log(y); O/p: 10

y += 5; // Equivalent to y = y + 5
console.log(y); O/p: 15

y -= 3; // Equivalent to y = y - 3
console.log(y); O/p: 12

y *= 2; // Equivalent to y = y * 2
console.log(y); O/p: 24

y /= 3; // Equivalent to y = y / 3
console.log(y); O/p: 8
--------------------------------------------------------------------------------------------------
// Arithmetic Operators: Used to perform mathematical operations. Examples include:
let a = 10;
let b = 5;  
console.log(a + b); // Addition: O/p: 15    
console.log(a - b); // Subtraction: O/p: 5
console.log(a * b); // Multiplication: O/p: 50
console.log(a / b); // Division: O/p: 2
console.log(a % b); // Modulus (Remainder): O/p: 0
------------------------------------------------------------------------------------------------

// Relational Operators: Used to compare values. Examples include:
let m = 10;
let n = 5;


console.log(m > n); 
// Greater than: O/p: true

console.log(m < n); 
// Less than: O/p: false

console.log(m >= n); 
// Greater than or equal to: O/p: true

console.log(m <= n); 
// Less than or equal to: O/p: false  

console.log(m == n); 
// Equality (loose): O/p: false (== Only checks value, not type)

console.log(m === n);
 // Equality (strict): O/p: false(=== Checks both value and type)

console.log(m != n); 
// Inequality (loose): O/p: true

console.log(m !== n); 
// Inequality (strict): O/p: true


--------------------------------------------------------------------------------------------------
Logical Operators: Used to combine or invert boolean values. Examples include:
let p = true;
let q = false;

console.log("AND",p && q); 
// Logical AND: O/p: false (true only if both operands are true)

console.log("OR",p || q); 
// Logical OR: O/p: true (true if at least one operand is true)

console.log("NOT",!p); 
// Logical NOT: O/p: false (inverts the boolean value)

-----------------------------------------------------------------------------------------------
Turnary Operator: A shorthand for an if-else statement that takes three operands. The syntax is: condition ? expressionIfTrue : expressionIfFalse.
let Age=100;
let isEligibleforMarrige=Age>=21 && Age<=60? "Person is Eligible for Marrige" : "Person is not Eligible for Marrige";
console.log(isEligibleforMarrige);
console.log(typeof(isEligibleforMarrige));

// O/p: Person is not Eligible for Marrige
//O/p: string

---------------------------------------------------------------------------------
Control Statements: Used to control the flow of execution in a program. Examples include:
1. If-Else Statements: Used to execute a block of code based on a condition.

let p=790; q=200; r=300;

if(p>q){

    if(p>r){

    console.log("P is greater number");
    
}
    else{
        console.log("R is greater number");
    }

}
else if(q>r){
    console.log("Q is greater number");
}
else{
    console.log("R is greater number");
}

Output: P is greater number

---------------------------------------------------------------------------------------

Switch Case Statements: Used to execute different blocks of code based on the value of a variable.
Condition & Decision Making Statements: Used to control the flow of execution based on conditions. Examples include:

let month=111;
switch(month){
        case 1:
            console.log("January");
            break;
        case 2:
            console.log("February");
            break;
        case 3:
            console.log("March");
            break;
        case 4:
            console.log("April");
            break;  
        case 5:
            console.log("May");
            break;
        case 6:
            console.log("June");
            break;
        case 7:
            console.log("July");
            break;
        case 8:
            console.log("August");
            break;
        case 9:
            console.log("September");
            break;
        case 10:
            console.log("October");
            break;
        case 11:    
            console.log("November");
            break;
        case 12:
            console.log("December");
            break;      
        default:
            console.log("Invalid month");
}      
Output: Invalid month
--------------------------------------------------------------------------------------------

Looping Statements: Used to execute a block of code repeatedly. Examples include:
1. For Loop: Used to execute a block of code a specific number of times.

for(let i=1; i<=5; i++){
    console.log(i);
}

Output:
1
2
3
4
5

2. While Loop: Used to execute a block of code as long as a specified condition is true.
let j=5;
while(j>0){
    console.log(j);
    j--;

}  

Output:
5
4
3
2
1

3. Do-While Loop: Similar to the while loop, but guarantees that the block of code will be executed at least once, as the condition is evaluated after the block is executed.
let k=5;
do{
    console.log(k);
    k--;
}while(k>0);

Output:
5
4
3
2
1   
--------------------------------------
Prime Number Check-
let b=5;
let isPrime = true;

for(let i=2; i<b; i++){
    if(b%i==0){
         isPrime = false;
        break;

    }
    
}
if ( isPrime && b>1){
    console.log(b+" is prime number");
}
else {
        console.log(b+" is not prime number");
    }
-----------------------------------------------------
let b=100;

for(let i=1; i<b; i++){

    if(i%5==0){
         
        console.log("----XXXXX------");
        continue;

    }
    console.log(i);
    
}


-----------------------------------------------------------

Arrays in JavaScript: Used to store multiple values in a single variable. Examples include:


console.log("-----------------------------------------------------------------");
console.log("Output:");

let arr=[1,2,3,4,5];
console.log(arr);                                  //   O/p: [ 1, 2, 3, 4, 5 ]
console.log(arr[0]);                               //   O/p: 1
console.log(arr[5]);                               //   O/p: undefined
console.log("Length: " + arr.length);              // O/p: 5  
-------------------------------------------
for(let i=0; i<arr.length; i++){
    console.log(arr[i]);
}   

for(num of arr){
    console.log(num);
}

O/p:
1
2
3
4
5       
---------------------------------------------------------------
arr.push(6);                     // O/p: [ 1, 2, 3, 4, 5, 6 ] add element at the end of the array
arr.pop();                       // O/p: [ 1, 2, 3, 4, 5 ]    remove element from the end of the array
arr.unshift(0);                   // O/p: [ 0, 1, 2, 3, 4, 5 ] add element at the beginning of the array
arr.shift();                      // O/p: [ 1, 2, 3, 4, 5 ] remove element from the beginning of the array
arr.indexOf(3);                   // O/p: 2  returns the index of the first occurrence of the specified element in the array, or -1 if it is not found.
arr.includes(8);                  // O/p: true  determines whether an array includes a certain value among its entries, returning true or false as appropriate.   
arr.join("|");                    // O/p: 1|2|3|4|5  joins all elements of an array into a string and returns this string. The elements will be separated by a specified separator (in this case, a pipe). If no separator is provided, the elements will be separated by a comma by default.
arr.reverse();                     // O/p: [ 5, 4, 3, 2, 1 ] reverses the order of the elements in an array in place. The first array element becomes the last, and the last array element becomes the first.
arr.sort();                         // O/p: [ 1, 2, 3, 4, 5 ] sorts the elements of an array in place and returns the sorted array. By default, the sort() method sorts the elements as strings in alphabetical and ascending order. To sort numbers correctly, you can provide a compare function as an argument to the sort() method. For example:
----------------------------------------------------------------------
*/




