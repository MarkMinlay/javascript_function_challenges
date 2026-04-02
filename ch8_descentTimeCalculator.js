// The Earth's atmosphere is divided into five layers:

// Exosphere (700–10,000 km): descent rate = 2000 m/s (near vacuum, free fall)
// Thermosphere (85–700 km): descent rate = 500 m/s (thin air, minimal drag)
// Mesosphere (50–85 km): descent rate = 200 m/s (air thickens, meteors burn here)
// Stratosphere (12–50 km): descent rate = 75 m/s (ozone layer, much denser)
// Troposphere (0–12 km): descent rate = 20 m/s (densest layer, parachute deploys 🪂)
// Sputnik 9's reentry begins from ~200 km. That's in the thermosphere. The atmospheric density increases as the capsule descends... the descent rate slows the lower it gets.

// Given a starting altitude (in km), calculate total descent time (in seconds and one decimal).

function calculateDescent(altitude) {
  let sec = 0;
  let current_altitude = altitude;
  
  if(current_altitude >= 700){
    sec += ((current_altitude-700) * 1000 )/2000;
    current_altitude = 700;
  }

  if(current_altitude > 85){
    sec += ((current_altitude-85) * 1000 )/500;
    current_altitude = 85;
  }


  if(current_altitude > 50){
    sec += ((current_altitude-50) * 1000 )/200;
    current_altitude = 50;
  }

  if(current_altitude > 12){
    sec += ((current_altitude-12) * 1000 )/75;
    current_altitude = 12;
  }

  if(current_altitude > 0){
    sec += (current_altitude * 1000) / 20;
  }

  return Math.round(sec * 10) / 10;
  
}

console.log(calculateDescent(85.001));
