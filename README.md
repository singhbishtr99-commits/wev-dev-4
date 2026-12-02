JavaScript Console Quiz Game (Lab 4)

A simple quiz game that runs entirely in the browser console. It uses prompt() to ask questions and alert() to give feedback, with no HTML or DOM manipulation.

Features
Questions and answers stored in a quizQuestions array of objects
runQuiz() function containing all quiz logic
for loop to ask each question in turn
Input normalized with toLowerCase() and trim() so capitalization and extra spaces don't matter
Immediate feedback after every answer (shows the correct answer when wrong)
Score tracking and a final score out of the total number of questions
6 questions (minimum requirement is 5)
How to Run
Open any browser (Chrome, Edge, Firefox).
Open the developer console (F12 or Ctrl + Shift + J / Cmd + Option + J).
Copy the entire contents of quiz.js, paste it into the console, and press Enter.
Answer each prompt and read the alert feedback.
The final score is shown in an alert and logged to the console.

Note: Some browsers ask you to type allow pasting before the console accepts pasted code.

Possible Improvements
Multiple-choice options
Timer per question
Hints for wrong answers
High scores saved with localStorage
Restart option
Files
quiz.js: the quiz code
README.md: this file