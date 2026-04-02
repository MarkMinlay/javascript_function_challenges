//You're given a 7x7 grid representing an area covered in Holi powders. Each cell contains an emoji representing one of these colors:
//["🟥", "🟧", "🟨", "🟩", "🟦", "🟪", "🟫"]
//Some colors may be missing from the grid. Can you find which ones are missing? 🤫
//Complete the function that finds and returns all the colors missing from the area (in that order).

function findMissingColors(grid) {
  const colors = ["🟥", "🟧", "🟨", "🟩", "🟦", "🟪", "🟫"];
  let missing_colors = [];
  for (let i = 0; i < colors.length; i++) {
    let counter = 0;
    for (let j = 0; j < grid.length; j++) {
      for (let k = 0; k < 7; k++) {
        if(grid[j][k] == colors[i]){
          counter++;
        }
      }
    }
    if(counter == 0){
      missing_colors.push(colors[i]);
    }
  }

  return missing_colors;
}

console.log(findMissingColors([["🟥", "🟧", "🟨", "🟩", "🟦", "🟥", "🟧"],     
["🟨", "🟩", "🟦", "🟥", "🟨", "🟩", "🟦"],     
["🟥", "🟧", "🟨", "🟩", "🟦", "🟥", "🟨"],     
["🟩", "🟦", "🟥", "🟧", "🟨", "🟩", "🟦"],     
["🟨", "🟥", "🟧", "🟨", "🟩", "🟦", "🟥"],     
["🟦", "🟩", "🟨", "🟥", "🟧", "🟩", "🟦"],    
["🟥", "🟧", "🟨", "🟩", "🟦", "🟨", "🟥"]]));