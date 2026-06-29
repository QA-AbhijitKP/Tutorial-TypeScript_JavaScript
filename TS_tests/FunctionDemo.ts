//TypeScript Function

/*
function tsfun(): void {
    console.log("This is a TypeScript function.");
}

tsfun();
//----------------------------------------------------------------
// Named Functions 
function sum(a: number, b: number): number {    
    return a + b;
}   

console.log("Sum of 5 and 10 is:", sum(5, 10));

//----------------------------------------------------------------
// Anonymous function-
let div=function(a:number,b:number):number{
    return a/b;
}   

console.log("Division of 10 and 2 is:", div(10,2));

//----------------------------------------------------------------
// Arrow function-
let mult=(a:number,b:number):number=>{
    return a*b;

}
console.log("Multiplication of 5 and 10 is:", mult(5,10));

//----------------------------------------------------------------  
//Callback function- a function passed as an argument to another function

function caller(callback:any){
    console.log("Inside caller function.");
    callback();
}

// 1st way to call callback function
caller(callbackFunction);

function callbackFunction():void{
    console.log("Inside callback function.");

}

// 2nd way to call callback function using anonymous function
caller(()=>console.log("Inside callback function using anonymous function."));


---------------------------------------------------------------------------------------------------------------------
Overloading functions- multiple versions of function with same name but different parameters.


function display(val: string): void;
function display(val: number): void;
function display(val: boolean): void;

function display(val: string|number|boolean): void {
    if (typeof val === 'string') {
        console.log("String value:", val);
        console.log(typeof(val));
    } else if (typeof val === 'number') {
        console.log("Number value:", val);
        console.log(typeof(val));
    } else {
        console.log("Boolean value:", val);
        console.log(typeof(val));
    }
}

display("Hello, TypeScript!");
display(true);

// 2nd way to overload function- Optional parameters
function addition(a: number, b?: number, c?: number): number 
{
    if (b== undefined && c== undefined)
        {
        return a;
    }
    else if (!(b== undefined) && (c== undefined)) 
        {
        
        return a + b;
    }
    else if (!(b== undefined) && !(c== undefined)) 
        
        {
        return a + b+ c;
        }
}

console.log("Addition of 5 is:", addition(5));
console.log("Addition of 5 and 10 is:", addition(5, 10));
console.log("Addition of 5, 10 and 15 is:", addition(5, 10, 15));

*/

function dis(Val1:string, Val2:number):void;
function dis(val1:number, val2:string):void;


function dis(v1:string|number, v2:string|number):void{

    console.log(v1," ", v2);
}

dis("Hello", 42);
dis(100, "World");


















//npx tsx FunctionDemo.ts 