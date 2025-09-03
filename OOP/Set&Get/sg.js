class R{
    constructor(w, h){
        this.w=w;
        this.h=h;
    }
    set w(nw){
        if(nw>0){
            this._w=nw;
        }else{
            console.error("Only positive numbers");
        }

    }
    
    set h(nh){
        if(nh>0){
            this._h=nh;
        }else{
            console.error("Only positive numbers");
        }

    }
    get w(){
        return this._w.toFixed(1);
    }
    get h(){
        return this._h.toFixed(1);
    }
    get a(){
        return this._h*this._w;
    }
}
const s=new R(9, 23);
console.log(s.h);
s.w=90;
console.log(s.w);
let u="LL";
if(typeof u !== "string"){
    console.log("DDDD");
}