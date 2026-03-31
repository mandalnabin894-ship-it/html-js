const bulb = document.getElementById("bulb") 
const on = document.getElementById("on")    
on.addEventListener("click", clickOn);
function clickOn(){
    bulb.src = "off.webp"
}

const off = document.getElementById("off")
off.addEventListener("click", clickOff);
function clickOff(){
    bulb.src ="on.webp"
}