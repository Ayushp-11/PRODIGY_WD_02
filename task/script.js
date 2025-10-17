let timer = document.querySelector('.timer');
let startbtn = document.getElementById('startbtn');
let stopbtn = document.getElementById('stopbtn');
let resetbtn = document.getElementById('resetbtn');
let loopbtn = document.getElementById('loopbtn');
let loops = document.getElementById('loops');

let msec = 0;
let secs = 0;
let mins = 0;
let timerID = null;
let loopCount = 0;

startbtn.addEventListener('click', function(){
    if(timerID !== null){
        clearInterval(timerID);         
    }
    timerID = setInterval(startTimer, 10);
});

stopbtn.addEventListener('click', function(){
    clearInterval(timerID);         
});

resetbtn.addEventListener('click', function(){
    clearInterval(timerID);   
    timer.innerHTML = '00 : 00 : 00';     
    msec = secs = mins = 0;
    loopCount = 0;
    loops.innerHTML = ''; 
});

loopbtn.addEventListener('click', function(){
    loopCount++;
    let msecString = msec < 10 ? `0${msec}` : msec;
    let secsString = secs < 10 ? `0${secs}` : secs;
    let minsString = mins < 10 ? `0${mins}` : mins;

    let loopTime = `${minsString} : ${secsString} : ${msecString}`;
    let p = document.createElement('p');
    p.textContent = `Loop ${loopCount}: ${loopTime}`;
    loops.appendChild(p);
});

function startTimer(){
    msec++;
    if(msec === 100){
        msec = 0;
        secs++;
        if(secs === 60){
            secs = 0;
            mins++;
        }
    }

    let msecString = msec < 10 ? `0${msec}` : msec;
    let secsString = secs < 10 ? `0${secs}` : secs;
    let minsString = mins < 10 ? `0${mins}` : mins;

    timer.innerHTML = `${minsString} : ${secsString} : ${msecString}`;
}
