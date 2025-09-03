const input=document.getElementById("in").value;
const b=document.getElementById("b");
const img=document.getElementById("i");
const la=document.getElementById("l1").textContent;
const yes=["yes", "yeah", "of course", "i do"];
const no=["no", "not", "of course not", "i dont"]
function P(){
    let y=0;
    for(let d=0; d<yes.length; d++ ){if(input.CaseLower()===yes[d]){y+=2; la+="You will regret for this";}}
    for(let r=0; r<no.length; r++ ){if(input.CaseLower()===no[r]){y++; la+="Thank you"}}
    let e=`emojy${String(y)}.png`;
    img.innerHTML=e.join('');


}