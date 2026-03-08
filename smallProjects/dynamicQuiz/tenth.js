const randomQuestions = [
  {
    question: 'What is the output of: console.log("5" - 2)?',
    options: ["52", "3", "3", "NaN"],
    correct: "3",
  },
  {
    question: "Which keyword is used to declare a variable?",
    options: ["var", "let", "const", "all"],
    correct: "all",
  },
  {
    question: "What does typeof [] return?",
    options: ["array", "object", "list", "undefined"],
    correct: "object",
  },
  {
    question: "Which method adds element to end of array?",
    options: ["push", "pop", "shift", "unshift"],
    correct: "push",
  },
  {
    question: "What is output of console.log(2 + true)?",
    options: ["2true", "3", "NaN", "true2"],
    correct: "3",
  },
];

const form = document.querySelector("form");

// const randomQuestions = [1, 2, 3, 4, 5];
randomQuestions.forEach((q, index) => {
    console.log(q,index)
  const qNumber = index + 1;

  const html = `
        <p>${qNumber}. ${q.question}</p>  
        ${q.options
          .map(
            (opt) => `
            <label>
                <input type="radio" name="q${index}" value="${opt}">${opt}</input>
            </label> <br> `
          )
          .join("")}<br>`;
       

form.innerHTML += html

});
form.innerHTML += `<button type="submit">Submit</button>`;
