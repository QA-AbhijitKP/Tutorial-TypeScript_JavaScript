/*
1. Create a function that takes an array of names, uses array destructuring to get the first name, and 
returns a template‑literal message "First name is: <name>". If the array is empty, return "No names found".


function getFirstNameMessage(names) {
  // Check if array is empty
  if (!names || names.length === 0) {
    return "No names found";
  }

  // Array destructuring to get the first name
  const [firstName] = names;

  // Return template literal message
  return `First name is: ${firstName}`;
}

//const fname=["Abhijit", "Patil", "Kiran"];
const fname=[];
console.log("-------------------------OUTPUT-----------------------------------");
console.log(getFirstNameMessage(fname));
console.log("------------------------------------------------------------------");


2. Create a function that takes an object representing a student { name, marks } and returns a new object with an extra field 
result set to "Pass" if marks ≥ 40, otherwise "Fail",Ensure the input is a valid object; otherwise return "Invalid student". 


function getStudentResult(student) {
  // Validate input: must be an object with name and marks
  if (
    typeof student !== "object" ||
    student === null ||
    !("name" in student) ||
    !("marks" in student)
  ) {
    return "Invalid student";
  }

  const { name, marks } = student;

  // Determine result
  const result = marks >= 40 ? "Pass" : "Fail";

  // Return new object with result field
  return {
    name,
    marks,
    result
  };
}
const student1 = { name: "Abhijit", marks: 75 };
const student2 = { name: "Kiran", marks: 32 };
const student3 = null;


console.log("-------------------------OUTPUT-----------------------------------");

console.log(getStudentResult(student1));
console.log(getStudentResult(student1));
console.log(getStudentResult(student1));

console.log("------------------------------------------------------------------");


3. Write a function that takes a name and age and returns a formatted string using template literals: "Hello <name>, 
you are <age> years old." If the inputs are invalid types, return "Invalid input".

function ageinfo(name, age):string{
    if (name==null || age==null){
        return "Invalid input";
    }
    else{
        return "Hello " +name+ "..!, you are " +age+ " years old.";
    }
}

let personal=ageinfo("Abhistha", 27);

console.log("-------------------------OUTPUT-----------------------------------");
console.log(personal);
console.log("------------------------------------------------------------------");



4. Given two objects person and details, use the spread operator to merge them and use destructuring to extract name, age, and city
from the merged object. Return a string: "Name: <name>, Age: <age>, City: <city>" using default values if any field is missing.

const person={name:"Abhijit"};
const details={age:34, city:"Mumbai"};

const persondetails={...person, ...details};
const {name = "Unknown",  age = 0,  city = "Not specified"}= persondetails;

console.log("-------------------------OUTPUT-----------------------------------");
console.log(`Name: ${name}, Age: ${age}, City: ${city}`);
console.log("------------------------------------------------------------------");



*/
//npx tsx TS_Assignement.ts 
