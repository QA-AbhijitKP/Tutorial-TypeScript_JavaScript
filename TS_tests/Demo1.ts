/*

console.log("Hello, this is Demo1.ts!");
// Data types in TypeScript

let a:number=10;   // Type annotation for a number variable
console.log("Value of a:", a, typeof(a));

let b:string="Hello";
console.log("Value of b:", b, typeof(b));

let c:boolean=true;
console.log("Value of c:", c, typeof(c));

let undefinedVar:undefined=undefined;
console.log("Value of undefinedVar:", undefinedVar, typeof(undefinedVar));

let nullVar:null=null;
console.log("Value of nullVar:", nullVar, typeof(nullVar));     

let d:any=100;
console.log("Value of d:", d, typeof(d));
d="Now I'm a string";
console.log("Value of d:", d,"|", typeof(d));

// Union types
let e:number|string=42;
console.log("Value of e:", e, typeof(e));
e="Now I'm a string";
console.log("Value of e:", e, typeof(e));

// Void type- used for functions that do not return a value

function greet():void {
    console.log("Hello, Void data type!");
}

greet();


------------------------------------------------------------------------------------------------------------------------------

*/

// Array-

let arr1:number[]=[1,2,3,4,5];

for(let i of arr1){ 
    console.log(i);
}

let arr2:Array<number|string>=["Hello",1,2,3,4,5,"Abhijit"];
for(let i of arr2){
    console.log(i);
}   

// Tuple- fixed length array with specified types for each element

let tuple1:[number,string,boolean]=[42,"Hello",true];
console.log("Tuple1:", tuple1); 
console.log(tuple1[0], tuple1[1]);















//npx tsx Demo1.ts 