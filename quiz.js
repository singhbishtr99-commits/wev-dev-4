// Lab 4: Console Quiz Game
// Paste this entire file into the browser console and press Enter.

// 1. Quiz questions array: each item is an object with a question and an answer
const quizQuestions = [
  { question: "What does HTML stand for?", answer: "hypertext markup language" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" },
  { question: "What is the capital of India?", answer: "new delhi" },
  { question: "Which array method adds an item to the end of an array?", answer: "push" },
  { question: "What is the result of 5 + 3 * 2?", answer: "11" },
  { question: "Which symbol is used for strict equality in JavaScript?", answer: "===" }
];

// 2. Function that runs the whole quiz
function runQuiz() {
  // 3. Score initialization
  let score = 0;

  // 4. Loop through every question
  for (let i = 0; i < quizQuestions.length; i++) {
    // 5. Prompt the user for an answer
    const userInput = prompt(
      "Question " + (i + 1) + " of " + quizQuestions.length + ":\n" +
      quizQuestions[i].question
    );

    // Handle Cancel (prompt returns null): treat as an empty answer
    // 6. Normalize the input
    const userAnswer = (userInput || "").toLowerCase().trim();
    const correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

    // 7 & 8. Check the answer and give immediate feedback
    if (userAnswer === correctAnswer) {
      score++;
      alert("Correct! Your score so far: " + score);
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  // 9. Display the final score
  alert("Quiz finished! Your final score: " + score + " out of " + quizQuestions.length);
  console.log("Final score: " + score + "/" + quizQuestions.length);
}

// 10. Start the quiz
runQuiz();
