const inputElement = document.getElementById("studentId");
const buttonElement = document.getElementById("button");
const paragraphElement = document.getElementById("grade");

buttonElement.addEventListener("click", function () {
  const id = inputElement.value;
  if (id > students.length || id < 1) {
    paragraphElement.textContent = "Please enter a valid student ID.";
    return;
  }
  const grade = calculateGrade(id);
  paragraphElement.textContent = grade;
});

const students = [
  { name: "Francis", id: "1", subjects: { math: 90, english: 86 } },
  { name: "Chioma", id: "2", subjects: { math: 67, english: 72 } },
  { name: "Charles", id: "3", subjects: { math: 56, english: 70 } },
  { name: "Amaka", id: "4", subjects: { math: 83, english: 95 } },
];

function getScores(id) {
  const index = id - 1;
  const student = students[index];
  const { math, english } = student.subjects;
  return [math, english];
}

function calculateMean(id) {
  const scores = getScores(id);
  const [mathScore, englishScore] = scores;
  return (mathScore + englishScore) / 2;
}

function calculateGrade(id) {
  const average = calculateMean(id);
  if (average >= 90 && average <= 100) {
    return "Grade A+";
  } else if (average >= 80 && average < 90) {
    return "Grade A";
  } else if (average >= 70 && average < 80) {
    return "Grade B";
  } else if (average >= 60 && average < 70) {
    return "Grade C";
  } else if (average >= 50 && average < 60) {
    return "Grade D";
  } else if (average >= 40 && average < 50) {
    return "Grade E";
  } else if (average >= 0 && average < 40) {
    return "Grade F";
  } else if (average < 0) {
    return "Grade cannot be less than 0!";
  } else if (average > 100) {
    return "Grade cannot be greater than 100!";
  } else {
    return "Invalid!";
  }
}
