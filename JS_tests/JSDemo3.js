/*
Exception Handling-
It is function in JavaScript is a mechanism to handle runtime errors gracefully. It allows developers to write code that can handle exceptions without crashing the program. 
The main components of exception handling in JavaScript are:
1. Try block: The code that may throw an exception is placed inside the try block. If an exception occurs, the control is transferred to the catch block.
2. Catch block: The catch block is used to handle the exception. It takes an argument, which is the error object that contains information about the exception.
3. Finally block: The finally block is optional and is used to execute code that must run regardless of whether an exception was thrown or caught. It is executed after the try and catch blocks, even if an exception was not handled.
*/


try {
    let denominator = 0;

    if (denominator === 0) {
        throw new Error("Number can't be divided by zero");
    }

    let result = 10 / denominator;
    console.log(result);

} catch (exception) {
    console.error("An error occurred:", exception.message);
}
finally {
    console.log("This block will always execute.");
}   



