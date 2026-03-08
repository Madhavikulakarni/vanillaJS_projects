const h2=document.querySelector('h2')

setInterval(()=>{
    const currentDate = Date.now();
    const olympcisDate = new Date(2028, 4, 30).getTime();
    let timer = olympcisDate - currentDate;

    if(timer>0){
      const days = Math.floor(timer / (1000 * 60 * 60 * 24));
      timer %= 1000 * 60 * 60 * 24;

      const hours = Math.floor(timer / (1000 * 60 * 60));
      timer %= 1000 * 60 * 60;

      const minutes = Math.floor(timer / (1000 * 60));
      timer %= 1000 * 60;

      const seconds = Math.floor(timer / 1000);
      timer %= 1000;

      h2.textContent = `Days : ${days}, Hours : ${hours}, Minutes : ${minutes}, Seconds : ${seconds}`;
    }
},1000)

