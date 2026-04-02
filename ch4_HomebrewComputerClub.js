//Given a list/array of text strings representing the
//front-panel switches on the Altair, convert them from 
//binary numbers to decimal numbers, and return the corresponding music notes.

function dompierMusic(switches) {
  const frequency = {
    261:"C4",
    294:"D4",
    329:"E4",
    349:"F4",
    392:"G4",
    440:"A4",
    494:"B4",
    523:"C5",
    0:"REST"};
    let output = [];
  for (let i = 0; i < switches.length; i++) {
    let binary = parseInt(switches[i], 2);
    output.push(frequency[binary]);
  }
  return(output);
}

console.log(dompierMusic(["0101001001", "0101001001", "0101001001", "0000000000", "0101001001", "0101001001", "0101001001", "0000000000", "0101001001", "0110001000", "0100000101", "0100100110", "0101001001", "0000000000", "0000000000"]));