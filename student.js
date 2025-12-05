// ------------------------------
//  Нэвтэрсэн сурагч
// ------------------------------
let currentUser = localStorage.getItem("currentUser");

if (!currentUser) {
    alert("Та эхлээд нэвтэрнэ үү!");
    location.href = "index.html";
}



// ------------------------------
//  Шалгалтын жагсаалт
// ------------------------------
function loadStudentExamList() {
    const exams = getExams();
    const box = document.getElementById("studentExamList");

    if (exams.length === 0) {
        box.innerHTML = "<p>Шалгалт байхгүй байна.</p>";
        return;
    }

    box.innerHTML = exams.map((e, i) => `
        <div class="question-block">
            <b>${e.title}</b>
            <button onclick="startExam(${i})">Эхлэх</button>
        </div>
    `).join("");
}



// ------------------------------
//  Оноо дуудах (saveScore → s.user, s.examTitle)
// ------------------------------
function loadScoreHistory() {
    const box = document.getElementById("scoreHistory");
    const results = getScores();

    const myScores = results.filter(r => r.user === currentUser);

    if (myScores.length === 0) {
        box.innerHTML = "<p>Өмнөх оноо байхгүй.</p>";
        return;
    }

    box.innerHTML = myScores.map(s => `
        <div>
            📘 ${s.examTitle} — <b>${s.score}</b> оноо
            <small>(${s.date})</small>
        </div>
    `).join("");
}



// ------------------------------
//  Шалгалт эхлүүлэх
// ------------------------------
function startExam(index) {
    localStorage.setItem("currentExam", index);
    location.href = "exam.html";
}



// ------------------------------
//  Ачаалахад
// ------------------------------
window.onload = () => {
    loadStudentExamList();
    loadScoreHistory();
};
