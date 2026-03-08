const body = document.querySelector(".digitalClockContainer");
const timeH1=document.querySelector('.time');

setInterval(()=>{
    const time = new Date();
    const finalTime = time.toLocaleString();
    timeH1.textContent = finalTime;
},1000)