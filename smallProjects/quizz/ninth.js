const answers = {
  q1: "3",
  q2: "all",
  q3: "object",
  q4: "push",
  q5: "3",
};
//  by taking array
// const answers = [
//   "3",
//   "all",
//   "object",
//   "push",
//   "3",
// ]

const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const result = document.querySelector(".result");
  const data = new FormData(form);
  let totalScore = 0;
  // console.log(data)
  for (let [name, value] of data.entries()) {
    console.log(name, value);

    if (answers[name] == value) {
      totalScore++;
    }
  }
  // console.log(totalScore);
  result.textContent = `You scored ${totalScore} out of ${
    Object.keys(answers).length
  }`;

  form.reset();
});

