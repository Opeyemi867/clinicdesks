// Subject filtering
function filterSubjects() {
  let input = document.getElementById("search").value.toLowerCase();
  let subjects = document.getElementById("subjects-list").children;
  for (let s of subjects) {
    s.style.display = s.textContent.toLowerCase().includes(input) ? "block" : "none";
  }
}

// Mock selecting answer
function selectOption(button) {
  let options = document.querySelectorAll("#options button");
  options.forEach(opt => opt.classList.remove("selected"));
  button.classList.add("selected");
}

// Mock mark for review
function markForReview() {
  alert("Question marked for review ⭐");
}

// Retry exam
function retryExam() {
  window.location.href = "exam.html";
}