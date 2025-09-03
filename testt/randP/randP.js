function GP(l, inUp, inLower, inN, inS){
    const lowChar="abcdefghijklmnopqrstuvwxyz";
    const UpChar="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberChar="0123456789";
    const SChar="`~!@#$%^&*()_+=-}{[]\|'\"\;:/?><,.№";

    let allowedChar=(inLower ? lowChar : "")+(inUp ? UpChar : "")+(inN ? numberChar : "")+(inS ? SChar : "");
    let password="";
    console.log(allowedChar);
    if(allowedChar.length<=l){
        for(let t=0; t!=l; t++){
            password+=allowedChar[Math.floor(Math.random*allowedChar.length)];
        }
    }    
    return password;

}


const pL=12;
const inUp=true;
const inLower=true;
const inN=true;
const inS=true;

const p=GP(pL, inUp, inLower, inN, inS);
console.log(`Generate password: ${p}`);