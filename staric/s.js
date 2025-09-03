class Util{
    static PI=3.14;
    static gD(r){
        let y=r*2;
        return y;
    }
    C(r){
        let v=r*2*this.PI;
        return v;
    }
    A(r){
        let a=r*(this.PI*this.PI);
        return a;
    }
}
class User{
    static userCount=0;
    static id=0;
    constructor(u){
        this.u=u;
        User.userCount++;
        this.id+=User.userCount;

    }
    U(){
        console.log(this.u);
    }
}
const user1=new User("F");
user1.U();
window.alert(Util.PI);
const f=new Util();
window.alert(f.PI);
let d=wimdow.prompt('');
console.log(f.gD(30));