
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const quizQuestions = [
  { question: "What is the capital of bihar?", answer: "patna" },
  { question: "2 + 2 equals what?", answer: "4" },
  { question: "Which planet is called the Red Planet?", answer: "mars" },
  { question: "HTML stands for HyperText Markup ____?", answer: "language" },
  { question: "JS me array ka length property kya hota hai? (hint: 'length')", answer: "length" }
];

function normalize(x) {
  return String(x ?? "").toLowerCase().trim();
}

let score = 0;
let current = 0;

console.log("\n=== Welcome to Prompt Quizzer (Console Edition) ===\n");

function askQuestion() {
  if (current >= quizQuestions.length) {
    console.log(` Final Score: {score} / ${quizQuestions.length}`);
    console.log("====================================");
    rl.close();
    return;
  }

  const q = quizQuestions[current];
  rl.question(`Q${current + 1}: ${q.question}\n> `, (ans) => {
    if (!ans.trim()) {
      rl.question("Do you want to quit? (yes/no): ", (quit) => {
        if (normalize(quit) === "yes") {
          console.log("\nQuiz ended early.");
          rl.close();
        } else {
          askQuestion(); // repeat same question
        }
      });
      return;
    }

    if (normalize(ans) === normalize(q.answer)) {
      console.log("✔ Correct!\n");
      score++;
    } else {
      console.log(`✖ Wrong! Correct: ${q.answer}\n`);
    }

    current++;
    askQuestion();
  });
}

askQuestion();