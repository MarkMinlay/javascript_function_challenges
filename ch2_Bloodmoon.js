// In The Legend of Zelda: Breath of the Wild, a Blood Moon occurs every 2 hours and 48 minutes.
// You are given a timestamp in the format "HH:MM" (24-hour time). Your task is to predict the next 3 times the blood moon will occur.
function bloodMoon(time) {
  let hour = time.substring(0, 2);
  let min = time.substring(3);
  let bloodmoon_times = [];

  for (let i = 0; i < 3; i++) {
    min = Number(min);
    hour = Number(hour);
    min = min + 48;
    if(min > 60){
      min = min - 60;
      hour = hour + 1;
    }

    hour = hour + 2;
    if(hour > 24){
      hour = hour - 24;
    }

    if(hour < 10){
      hour = "0" + hour;
    }

    if(min < 10){
      min = "0" + min;
    }

    bloodmoon_times.push(hour+":"+min);
  }
  return bloodmoon_times;

}

console.log(bloodMoon("22:30"));