export function startClock(settings){
  const tick=()=>{const now=new Date();document.querySelector('#clock').textContent=new Intl.DateTimeFormat('zh-TW',{hour:'2-digit',minute:'2-digit',hour12:settings.twelveHour}).format(now);document.querySelector('#date').textContent=new Intl.DateTimeFormat('zh-TW',{year:'numeric',month:'long',day:'numeric',weekday:'long'}).format(now);};
  tick();setInterval(tick,1000);
}
