let score = 0;

// question 1
const answer1 = Number(
    prompt(
        "What is the largest planet in our solar system?\n\n1. Earth\n2. Jupiter\n3. Sun"
    )
);

if (Number.isNaN(answer1)) {
    alert("You must enter a number.");
} else if (answer1 < 1 || answer1 > 3) {
    alert("Your number must be 1, 2, or 3.");
} else if (answer1 === 2) {
    alert("Correct! Jupiter is the largest planet in our solar system.");
    score++;
} else {
    alert("Your answer is incorrect.");
}

// question 2
const answer2 = Number(
    prompt(
        "What war ended in 1945?\n\n1. World War I\n2. World War II\n3. Korean War"
    )
);

if (Number.isNaN(answer2)) {
    alert("You must enter a number.");
} else if (answer2 < 1 || answer2 > 3) {
    alert("Your number must be 1, 2, or 3.");
} else if (answer2 === 2) {
    alert("Correct! World War II ended in 1945.");
    score++;
} else {
    alert("Your answer is incorrect.");
}

// question 3
const answer3 = Number(
    prompt(
        "What sailed to America in 1492?\n\n1. Tom Hanks\n2. Christopher Columbus \n3. Iron Man"
    )
);

if (Number.isNaN(answer3)) {
    alert("You must enter a number.");
} else if (answer3 < 1 || answer3 > 3) {
    alert("Your number must be 1, 2, or 3.");
} else if (answer3 === 2) {
    alert("Correct! Christopher Columbus sailed to America in 1492.");
    score++;
} else {
    alert("Your answer is incorrect.");
}

    const totalQuestions = 3;

    if (score === 0) {
        alert("You got 0 out of 3 questions correct... Keep studying.");
    } else if (score === 3) {
        alert("You got all questions correct. You're a genius!");
    } else {
        alert(`You got ${score} out of 3 questions correct. Better luck next time.`);
    }