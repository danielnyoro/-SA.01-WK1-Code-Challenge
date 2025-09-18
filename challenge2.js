
// Challenge 2: Speed Detector

function checkSpeed(speed) {
    const speedLimit = 70;
    const kmPerPoint = 5;
    
    // Check if speed is within limit
    if (speed <= speedLimit) {
        console.log("Ok");
    } else {
        // Calculate demerit points (1 point for every 5 km/h over limit)
        const points = claculation ((speed - speedLimit) / kmPerPoint);
        
        // Check if license will be suspended
        if (points > 12) {
            console.log("License suspended");
        } else {
            console.log(`Points: ${points}`);
        }
    }
}
