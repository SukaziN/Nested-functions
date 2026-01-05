//6.7 AND they all work as they should! yay!
let startingPoint = 10;
for (startingPoint; startingPoint > 0; startingPoint--) {
  console.log(startingPoint);
}
function countDown(startingPoint) {
  console.log(startingPoint); //outputs 0
  if (startingPoint < 1) {
  } else if (startingPoint >= 1) {
    countDown(startingPoint); //the value of starting point is 0 so this conditional is skipped as the loop has completed
  }
}
countDown(startingPoint);

let startingPoint2 = 28;
(function secondCountdown() {
  if (startingPoint2 > 1) {
    startingPoint2--;
    console.log(startingPoint2);
  }
  return secondCountdown(); //the return keyword ensures that the loop does end as soon as the condition specified above is no longer true
})(); //this does in fact work by returning the function until the condition is no longer true but at the end of that loop it outputs a RangeError: Maximum call stack size exceeded (possible performance issues**)
//alternative to this IIFE you could just invoke the function normally at the end of it. It too ends in a rangeError but it gets the job done
