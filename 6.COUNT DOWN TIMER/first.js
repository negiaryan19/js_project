setInterval(()=>{
    const result = document.getElementById('result');

// current and olympic time
const currentTime = Date.now();
const olympicTime = new Date(2028, 6, 14).getTime();

let timer = olympicTime - currentTime;

// converting milliseconds

const day = Math.floor(timer / (1000 * 60 * 60 * 24));
timer %= 1000 * 60 * 60 * 24;

const hour = Math.floor(timer / (1000 * 60 * 60));
timer %= 1000 * 60 * 60;

const minute = Math.floor(timer / (1000 * 60));
timer %= 1000 * 60;

const second = Math.floor(timer / 1000);
timer %= 1000;

result.textContent = `${day} days : ${hour} hours : ${minute} minutes : ${second} seconds`;


},1000)


