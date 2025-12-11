
let h2=document.querySelector('h2');
let bulb=document.querySelector("#id");
let btn=document.querySelector("#btn")

let flag=0;
btn.addEventListener("click",function(){
  if(flag === 0){
    bulb.style.backgroundColor="yellow";
    btn.innerHTML="OFF";
    h2.innerHTML="Bulb ON"
    flag=1;
  }else{
    bulb.style.backgroundColor="black";
    btn.innerHTML="ON";
    h2.innerHTML="Bulb OFF";
    flag=0;
  }
});