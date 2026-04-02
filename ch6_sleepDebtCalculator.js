// You’re given the hours each team member planned to sleep vs. actually slept over a week. 🛌💤

// Sleep Debt=max(0, Planned Sleep−Actual Sleep)
Planned Sleep: Hours someone intended to sleep
Actual Sleep: Hours they actually got
max(0, x): Returns the larger of 0 or x.
Complete the function and return:

The total sleep debt for the week (including +1 Daylight Savings hour)
The longest streak of consecutive days with sleep debt
Return an array with two numbers.

function calculateSleepDebt(planned, actual) {
  let sleepDebt = 1;
  let streak = 0;
  let longestStreak = 0;
  
  for (let i = 0; i < planned.length; i++) {
    if(planned[i] > actual[i] ){
      streak = streak + 1;
      if(longestStreak < streak){
        longestStreak = streak;
      }
      sleepDebt = sleepDebt + (planned[i] - actual[i])
    }else{
      streak = 0;
    }
  }

  return [sleepDebt, longestStreak];

}

let planned = [7.5, 8, 7.5, 8, 8.5, 8, 7.5]
let actual = [5, 12, 6, 6, 9, 8, 6.5]

console.log(calculateSleepDebt(planned, actual));

