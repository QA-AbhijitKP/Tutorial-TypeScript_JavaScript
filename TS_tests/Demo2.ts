/*Typescript Object-
Object- An object is a collection of key-value pairs. It contains:      
1. Properties- key-value pairs that represent the state of the object.
2. Methods- functions that represent the behavior of the object.    





let person={
    name:"Abhijit",
    age:30, 
    contact:"9730127528",
    getDetails: function() {
        console.log(person.age," ",person.name," ",person.contact);
    }
}   

person.getDetails();    // Calling method to display details of person 

console.log(person.age," ",person.name," ",person.contact); //calling properties to display details of person



//In line type object-

let person1={
    name:string;
    age:number,
    contact:string
}={

    name:"Abhijit",
    age:30, 
    contact:"9730127528"        

}
console.log(person1.age," ",person1.name," ",person1.contact); //calling properties to display details of person

// Type alias for object-

type student={
    name:string,
    age:number,
    course:string
    getinfo:()=>string
        
}

let sr1:student={   
    name:"Alice",
    age:22,
    course:"Computer Science",
    getinfo:function():string{  
    
     return `name=${this.name}, age=${this.age}, course=${this.course}`;
    }
}

console.log(sr1.getinfo()); // calling method to display details of student
---------------------------------------------------------------------------------------------------------------------------------
                  --------------//IMPORTANT//--------
Classes- blueprint for creating objects with properties and methods.

Priavte variable we have to create get & set method.


class Car{
    // Instance properties
     private make:string;
     private model:string;
    private year:number;
    static country:string;

  // Constructor to initialize properties
    constructor(make:string, model:string, year:number){
        this.make=make;
        this.model=model;
        this.year=year;



    }


    // Method to display car details
    displayDetails(){
        console.log(this.make);
        console.log(this.model);
        console.log(this.year);
    }
    static getcountry(){
        console.log(Car.country);

    }

    getmake():string{
        return this.make;
    }
    setmake(make:string){
        this.make=make;
    }
    
    
    getmodel():string{

        return this.model;
    }

    setmodel(model:string){
        this.model=model;
    }
    
    getyear():number{
        return this.year;
    }  

    setyear(year:number){
        this.year=year;
    }



}




let c1=new Car("BMW", "G5", 2010 );

c1.displayDetails( );


Car.country="INDIA";
console.log(Car.country);

let c2=new Car("Audi", "X3", 2015)
c2.displayDetails( );

Car.getcountry( );


---------------------------------------------------------------------------------------------------------------------------------
Inheritance- Inheritance in TypeScript allows one class to reuse properties and methods from another class using the extends
keyword. It helps in code reusability and maintaining a clean structure.    
Parent class-
Child Class-

*/

class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    greet(): string {
        return `Hello, my name is ${this.name}`;
    }
}

class Student extends Person {
    course: string;

    constructor(name: string, course: string) {
        super(name);                                    // call parent constructor
        this.course = course;
    }

    getDetails(): string {
        return `${this.greet()}, and I study ${this.course}`;
    }
}

const s1 = new Student("Alice", "Computer Science");
console.log(s1.getDetails());









