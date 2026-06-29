// Class in TS-


class calculator{
    add(a:number, b:number, c?:number):number
    {
        if(c !== undefined){
            return a+b+c;
        }else{
            return a+b;
        }
    }

}

let cal1= new calculator();
console.log("2 Para", cal1.add(50,70));
console.log(cal1.add(10,50,70));

// Method Overidding- Method overriding happens when a child class provides its own implementation of a method that already exists in the parent class.

class Animal {
    makeSound(): void {
        console.log("Animal makes a sound");
    }
}

class Dog extends Animal {
    override makeSound(): void {
        console.log("Dog barks");
    }
}

const d = new Dog();
d.makeSound();

// Access Modifier- Public, Private, static

//Interfaces and Modules in Typescript- .



