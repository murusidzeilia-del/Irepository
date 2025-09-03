const textBox=document.getElementById(`textBox`);
const toFahrenheit=document.getElementById(`toFahrenheit`);
const toCelsius=document.getElementById(`toCelsius`);
const result=document.getElementById(`result`);
let temp;
function convert(){

    if(toFahrenheit.checked){
        result.textContent="You selestrd to Fahrenheit";
        temp=Number(textBox.value) *9/5+32;
        result.textContent=temp.toFixed(1)+"oF";
    }else if(toCelsius.checked){
        result.textContent="You selestrd to Celsius";
        result.textContent="You selestrd to Fahrenheit";
        temp=(Number(textBox.value)-32) *5/9;
        result.textContent=temp.toFixed(1)+"oF";

    }else{
        result.textContent="Select a unit";
    }

}