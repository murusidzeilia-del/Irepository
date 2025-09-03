let hour=window.prompt("How many hours");
let m=window.prompt("How many minutes");
let s=window.prompt("How many seconds");
let b=1;
if(s>60){
    m+=s-60;
}
if(m>60){
    hour+=m-60;
}
while(m!=0 && hour!=0 && s!=0){
    if(b==1){
        if(s==0 && m>0){ m--;s+=59;}
        if(m==0 && hour>0){hour--;m+=59;}
        setTimeout(function(){s--;},1000);
    }
    document.getElementById("b").onclick=function(){let b=1-b;}
    document.getElementById("t").textContent=`${hour}:${m}:${s}`;
}