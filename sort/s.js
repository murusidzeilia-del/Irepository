let m1=["A", "C", "B"];
let m2=["AC", "AB", "BA"];
let m3=[1, 3, 5, 2];
//m3.sort();
//m2.sort();
//m1.sort();
/*console.log(m3.sort());
console.log(m2.sort());
console.log(m1.sort());
console.log(m3.sort((a,b)=>a-b));
console.log(m3.sort((a,b)=>b-a));
*/
let mP=[
    {n:"David", a:31, h:1.8},
    {n:"Goosew", a:30, h:1.7},
    {n:"Alan Becker", a:35, h:1.75}
]
let maP=[
    {n:"David", a:31, h:1.8},
    {n:"Goosew", a:30, h:1.7},
    {n:"Alan Becker", a:35, h:1.75}
]
let mPa=[
    {n:"David", a:31, h:1.8},
    {n:"Goosew", a:30, h:1.7},
    {n:"Alan Becker", a:35, h:1.75}
]
let t=mP.sort((a, b)=>b.a-a.a);
console.log(t);
let s=maP.sort((a, b)=>a.a-b.a);
console.log(s);
let y=mPa.sort((a, b)=>b.h-a.h);
console.log(y);
