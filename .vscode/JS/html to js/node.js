document.getElementById("text").innerHTML ="Let's connect JS to html";
    document.getElementById("time").innerHTML ="Date:" + Date();
    const btn = document.getElementById("btn");
    let c = 0;
    btn.addEventListener("click", onclick);
    function onclick() {
        let countEle = document.getElementById("count");
        c= c + 1 ;
        countEle.innerHTML = c;
        c%2===0? countEle.style.color = "red":
        countEle.style.color = "green"
    

        countEle.style.fontSize = c*10 + "px";
    }
