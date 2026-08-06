let score = 0;

let mchoiceInput;
let mchoice;

mchoiceInput =
  prompt(`Which player holds the all-time record for points in Dallas Mavericks history?
    [1] Derek Harper
    [2] Mark Aguirre 
    [3] Michael Finley
    [4] Dirk Nowitzki 
    `);

mchoice = Number(mchoiceInput);

if (Number.isNaN(mchoice)) {
  alert("You must enter a number");
} else if (mchoice < 1 || mchoice > 4) {
  alert("You must enter a number between 1 and 4");
} else if (mchoice === 4) {
  score++;
  alert("Nice job!");
} else {
  alert("WRONG! Nice Try.");
}

mchoiceInput =
  prompt(`Which team did the Dallas Mavericks defeat in the 2011 NBA Finals?
    [1] The Los Angeles Lakers
    [2] The Oklahoma City Thunder
    [3] The Miami Heat
    [4] The Portland Trailblazers`);

mchoice = Number(mchoiceInput);

if (Number.isNaN(mchoice)) {
  alert("You must enter a number");
} else if (mchoice < 1 || mchoice > 4) {
  alert("You must enter a number between 1 and 4");
} else if (mchoice === 3) {
  score++;
  alert("Nice job!");
} else {
  alert("WRONG! Nice try.");
}

mchoiceInput =
  prompt(`Which Dallas Mavericks player from the 2011 Championship team later went on to become the Mavericks head coach?
    [1] Tyson Chandler 
    [2] Jason Kidd
    [3] Jason Terry
    [4] Brian Cardinal `);

mchoice = Number(mchoiceInput);

if (Number.isNaN(mchoice)) {
  alert("You must enter a number");
} else if (mchoice < 1 || mchoice > 4) {
  alert("You must enter a number between 1 and 4");
} else if (mchoice === 2) {
  score++;
  alert("Nice job!");
} else {
  alert("WRONG! Nice try.");
}

if (score === 3) {
  alert(
    `Mission Complete! You finished the Pop Quiz. Awesome job! You got all ${score} questions right!`,
  );
} else if (score === 0) {
  alert(
    `Mission complete! You finished the Pop Quiz. Better luck next time, pal. You got ${score} questions right. Do a little research and try again to see if you can get them all right!`,
  );
} else {
  alert(
    `Mission complete! You finished the Pop Quiz. You did alright. You got some questions right, but only ${score} out of 3. Try again to see if you can get them all right!`,
  );
}
