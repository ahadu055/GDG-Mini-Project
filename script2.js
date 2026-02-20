function startTest() {

  let score = 0;

  // Question 1
  let sleepHours = parseFloat(prompt("How many hours do you sleep per day?"));

  if (sleepHours >= 4) {
    score++;
  }

  // Question 2
  let likesMusic = prompt("Do you enjoy music? (yes / no)");

  if (likesMusic.toLowerCase() === "yes") {
    score++;
  }

  // Question 3 (simple math)
  let mathAnswer = parseInt(prompt("What is 5 + 3?"));

  if (mathAnswer === 8) {
    score++;
  }

  // Question 4
  let tired = prompt("Do you get tired? (yes / no)");

  if (tired.toLowerCase() === "yes") {
    score++;
  }

  // Question 5
  if (score >= 3) {
    alert("You are definitely human!");
  } 
  else if (score >= 1) {
    alert("Half human, half robot!");
  } 
  else {
    alert("Robot detected!");
  }

  console.log("Final score:", score);
}