// Tech companies track and publish the percentage of women in their workforce each year. Your mission: Analyze these trends and quantify each company's progress in “closing the gap.”
// Given annual percentages from official diversity reports published by some companies, complete the function that returns three metrics:

// Net Change Per Year: Average yearly increase or decrease (round to four decimals).
// Formula for Net Change Per Year = Last Year−First Year/Years−1

 
// Trend: Compares the last 3-year average to the first 3-year average:
// "improving": last 3-year average higher
// "stagnating": averages equal
// "declining": last 3-year average lower

// Dips: Number of years where the percentage decreased compared to the previous year.
// Return an array with three values (Net Change Per Year, Trend, Dips).

function analyze(percentages) {
  let ncpy = (percentages[percentages.length - 1] - percentages[0])/(percentages.length - 1);
  let firstThreeYearsAvg = 0;
  let lastThreeYearsAvg = 0;  
  let trend = "";
  let dip = 0; 
  let noOfYears = percentages.length;
  let prevYear = percentages[0];

  for (let i = 0; i < noOfYears; i++) {
    if(i < 3){
      firstThreeYearsAvg = firstThreeYearsAvg + percentages[i];
    }

    if(i > noOfYears - 4){
      lastThreeYearsAvg = lastThreeYearsAvg + percentages[i];
    }

    if(prevYear > percentages[i]){
      dip = dip + 1;
    }
    prevYear = percentages[i];
  }
  
  firstThreeYearsAvg = firstThreeYearsAvg/3;
  lastThreeYearsAvg = lastThreeYearsAvg/3;

  if(lastThreeYearsAvg > firstThreeYearsAvg){
    trend = "improving";
  }else if(lastThreeYearsAvg < firstThreeYearsAvg){
    trend = "declining";
  }else{
    trend = "stagnating";
  }

  ncpy = Number(ncpy.toFixed(4));

  return [ncpy, trend, dip];
}
 let input = [42.0, 43.0, 42.0, 43.0, 44.0, 44.0, 44.6, 44.8, 44.7, 45.0, 45.8]
console.log(analyze(input));