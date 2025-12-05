let questions = [];

// ----------------------------------
//      Асуулт нэмэх
// ----------------------------------
function addQuestion() {
    questions.push({
        q: "",
        A: "", B: "", C: "", D: "", F: "",
        correct: "A"
    });
    renderQuestions();
}

// ----------------------------------
//      Асуултыг дэлгэцэнд зурах
// ----------------------------------
function renderQuestions() {
    const box = document.getElementById("questionArea");
    box.innerHTML = "";

    questions.forEach((item, i) => {

        const div = document.createElement("div");
        div.className = "question-block";

        div.innerHTML = `
            <input placeholder="Асуулт" value="${item.q}"
                oninput="questions[${i}].q=this.value">

            <input placeholder="A" value="${item.A}"
                oninput="questions[${i}].A=this.value">

            <input placeholder="B" value="${item.B}"
                oninput="questions[${i}].B=this.value">

            <input placeholder="C" value="${item.C}"
                oninput="questions[${i}].C=this.value">

            <input placeholder="D" value="${item.D}"
                oninput="questions[${i}].D=this.value">

            <input placeholder="F" value="${item.F}"
                oninput="questions[${i}].F=this.value">

            <label>Зөв хариулт:</label>
            <select onchange="questions[${i}].correct=this.value">
                <option ${item.correct==="A"?"selected":""}>A</option>
                <option ${item.correct==="B"?"selected":""}>B</option>
                <option ${item.correct==="C"?"selected":""}>C</option>
                <option ${item.correct==="D"?"selected":""}>D</option>
                <option ${item.correct==="F"?"selected":""}>F</option>
            </select>
        `;

        box.appendChild(div);
    });
}


// ----------------------------------
//      Шалгалт хадгалах
// ----------------------------------
function saveExam() {
    const title = document.getElementById("examTitle").value.trim();
    if (!title) return alert("Шалгалтын нэр оруул!");

    const exams = getExams();

    // Хуучин reference захаас сэргийлнэ
    exams.push({
        title,
        questions: JSON.parse(JSON.stringify(questions))
    });

    saveExams(exams);

    alert("Амжилттай хадгаллаа!");

    // дараагийн шалгалтын өмнө хоослох
    questions = [];
    renderQuestions();
    loadExamList();
}


// ----------------------------------
//      Шалгалтын жагсаалт
// ----------------------------------
function loadExamList() {
    const list = document.getElementById("examList");
    const exams = getExams();

    list.innerHTML = exams
        .map(e => `<div class="exam-item">📘 ${e.title}</div>`)
        .join("");
}


// ----------------------------------
//      Сурагчдын үр дүн
// ----------------------------------
function loadResults() {
    const box = document.getElementById("resultList");
    const results = getScores();

    if (!results.length) {
        box.innerHTML = "<p>Одоогоор сурагч шалгалт өгөөгүй байна.</p>";
        return;
    }

    box.innerHTML = `
        <table border="1" class="score-table">
            <tr>
                <th>Сурагч</th>
                <th>Шалгалт</th>
                <th>Оноо</th>
                <th>Огноо</th>
            </tr>

            ${results.map(r => `
                <tr>
                    <td>${r.user}</td>
                    <td>${r.examTitle}</td>
                    <td>${r.score}</td>
                    <td>${r.date}</td>
                </tr>
            `).join("")}
        </table>
    `;
}


// ----------------------------------
//      НЭГ Л window.onload ашиглана
// ----------------------------------
window.onload = () => {
    loadExamList();
    loadResults();
};
