//npx tsx TS_HW_01.ts 
/*

Homework-01: TypeScript Basics
-------------------------------------------------------------------------

1. Write a function fizzName(n, name) that:
Returns "Fizz" if n is divisible by 3,
Returns "Buzz" if n is divisible by 5,
Returns "FizzBuzz" if n is divisible by 3 and 5,                             
Otherwise returns the given name (a non-empty string). call the function globally. */
console.log("----------------------------------------------------------------");
console.log("Question 1: Output :");
function fizzname(n:number, name:string):string{
 if(n%3==0 && n%5==0)
    {
        return "FizzBuzz";
    }
    else if(n%5==0)
    {
        return "Buzz";
    }
    else if(n%3==0)
    {
        return "Fizz";
    }
    else
    {
        return name.toString();
    }
}

console.log(fizzname( 15, "Alice"));
console.log(fizzname(3, "Alice"));
console.log(fizzname(5, "Alice"));
console.log(fizzname(7, "Abhijit"));    

console.log("----------------------------------------------------------------");


/*
2. Write a function ticketPrice(age, isStudent) that returns the final price 
using if/else: base ₹200, 50% off if age < 12, 25% off if age ≥ 60, extra 10% off 
if isStudent is true.
Validate types (age number, isStudent boolean) and use let/const; if invalid, return "Invalid input".
*/
console.log("----------------------------------------------------------------");
console.log("Question 2: Output :");


function ticketprice(age:number, isStudent:boolean):string{
    if(typeof age !== 'number' || typeof isStudent !== 'boolean'){
        return "Invalid input";
    }else if(age<12){
        return "Ticket price is: ₹"+(200*0.5);
    }else if(age>=60){
        return "Ticket price is: ₹"+(200*0.75);
    }else if(isStudent){
        return "Ticket price is: ₹"+(200*0.9);
    }else{
        return "Ticket price is: ₹200";
    }       

}


console.log(ticketprice(10, true));
console.log(ticketprice(65, false));
console.log(ticketprice(30, true));
console.log(ticketprice(30, false));
console.log(ticketprice("thirty", true)); 



/*
3. Write a function sumOfDigits(n) that takes a positive number and uses a loop to calculate and return the sum of its digits. */
console.log("----------------------------------------------------------------");
console.log("Question 3: Output :");

function sumOfDigits(n:number):number{
    let sum:number=0;
    while(n>0){
        sum+=n%10;
        n=Math.floor(n/10);
    }
    return sum;
}

console.log("Sum of digits in 123:", sumOfDigits(123)); // Output: 6
console.log("Sum of digits in 456:", sumOfDigits(456)); // Output: 15


/*
4. Create shippingFee(weight, zone) that uses if/else if to compute base fee by zone 
("local"=₹50, "national"=₹100, "international"=₹300) and adds ₹20 per kg above 2kg.     */
console.log("----------------------------------------------------------------");
console.log("Question 4: Output :");

function shippingFee(weight:number, zone:string):string{
    let baseFee:number;
    if (zone==="local"){
        baseFee=50;
    }else if(zone==="national"){
        baseFee=100;
    }   else if(zone==="international"){
        baseFee=300;
    }  else{
        return "Invalid zone";
    }   
    if(weight>2){
        return "Shipping fee is: ₹"+(baseFee+(weight-2)*20);
    }else{
        return "Shipping fee is: ₹"+baseFee;
    }
}       

console.log(shippingFee(1.5, "local"));             // Output: Shipping fee is: ₹50
console.log(shippingFee(3, "national"));            // Output: Shipping fee is: ₹140
console.log(shippingFee(5, "international"));       // Output: Shipping fee is: ₹380
console.log(shippingFee(2, "unknown"));              // Output: Invalid zone        

console.log("----------------------------------------------------------------");