// Technical Element Score (TES)

// Each skating element (jump, spin, or step sequence) has a base value.
// Nine judges assign a Grade of Execution (GOE) for each element (-5 to 5).
// To reduce bias, the highest and lowest GOE are dropped.
// The remaining 7 are averaged.
// The element score is calculated as:
// Element Score=Base Value+(Average GOE×0.1×Base Value)
// The TES is the sum of all element scores.
// Given these rules, complete the function to calculate the TES (round it to one decimal place).


function calculateScore(elements) {
  let finalScore = 0;
  for (let i = 0; i < elements.length; i++) {
    let score = 0;
    let bv = elements[i][1];
    let goe = elements[i][2];
    goe.sort((a, b) => b - a);
    let goeTotal = 0;
    let aGoeTotal = 0;

    for (let j = 0; j < goe.length; j++) {
      if(j != 0 &&  j != 8){
        goeTotal = goeTotal + goe[j];
      }
    }
    aGoeTotal = goeTotal/7;
    score = bv+(aGoeTotal * 0.1 * bv);
    finalScore = finalScore +score;
  }
  return finalScore.toFixed(1);
}


elements = [
  ["Triple Flip",            9.7,  [3, 2, 3, 3, 2, 4, 3, 2, 3]],
  ["Triple Lutz+Toe Combo", 12.5,  [4, 5, 4, 5, 5, 4, 4, 3, 4]],
  ["Triple Salchow",         7.0,  [2, 3, 2, 2, 3, 2, 2, 3, 2]],
  ["Triple Loop",            6.0,  [3, 3, 2, 4, 3, 3, 2, 3, 2]],
  ["Step Sequence",          3.3,  [4, 4, 4, 4, 3, 3, 4, 3, 4]]
]

console.log(calculateScore(elements));