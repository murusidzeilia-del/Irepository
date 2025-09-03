class Animal{
    constructor(n, a){
        this.n=n;
        this.a=a;
    }
}
class Rabbit extends Animal{
    constructor(n, a, speed){
        super();
        this.speed=speed;
    }
}
class Man extends Animal{
    constructor(n, a, IQ){
        super();
        this.IQ=IQ;
    }
}
class Dog extends Animal{
    constructor(n, a, d=60){
        super(n, a);
        this.d=d;

    }
    bark(){
        let f=`BARK\n`;
        console.log(`Desibel ${this.d}`);
        console.log(f.repeat(9));
    }
}
const r=new Man("Jeims", 40, 101);
console.log(r.IQ);
const v=new Dog("Sharik", 10, 70);
v.bark();
let m={
    d:"OL",
    x:"PO"
}
console.log(m.d);