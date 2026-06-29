//Interfaces in TS-
/*
interface Vehicle{
    model:string;
    price:number;
    getinfo():string;
    getspeedlimit():number;

}

interface car extends Vehicle{
    getspeedlimit():number;
}



let bike: Vehicle = {
    model: "Hero",
    price: 90000,
    getinfo(): string {
        return `Model= ${this.model}, Price=${this.price}`;
    },
    getspeedlimit():number
    {
        return 80;
    }
}
 
console.log(bike.getinfo());

class suzuki implements CNGCar, PetrolCar{
     model:string;
    price:number;

    constructor(model:string, price:number){
        this.model=model;
        this.price=price;
    }

    getinfo(): string {
     return `Model= ${this.model}, Price=${this.price}`;   
    }

    getspeedlimit():number
    {
        return 80;
    }

    getmilage():number{
        return 30;
    }


}


let maruti= new suzuki("Alto", 700000);
console.log(maruti.getinfo);

-----------------------------------------------------------------------------------------------------------------------------------
*/

