const f={
    a:34,
    b:23,
    D:function(){console.log(this.a+this.b)},
    DD:()=>{console.log(f.a-f.b)}
}
f.D();
f.DD();
const flowey={
    petals:5,
    pol:`W`,
    g:function(){console.log(`${this.pol}  www ${this.petals} `)}
}
flowey.g();