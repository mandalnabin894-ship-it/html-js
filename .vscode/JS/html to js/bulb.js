const Ele = document.getElementById("font")
Ele.addEventListener("click",onclick)
let Fs= 10
function onclick (){
    Fs = Fs+1, Ele.style.fontSize= `${fs}px`
}