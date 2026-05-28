const min=document.getElementById("min");
const max=document.getElementById("max");
const button=document.getElementById("submit");
const result=document.getElementById("result");
button.onclick=function(){
    let random=Math.floor(Math.random()*(Number(max.value)-Number(min.value))+Number(min.value));
    result.textContent="Random number between "+min.value+" and "+max.value+" is: "+random;
}