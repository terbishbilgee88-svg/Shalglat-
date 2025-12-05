let exam;
let time = 420; // 7 минут
let timer;

// Нэвтэрсэн сурагч
let currentUser = localStorage.getItem("currentUser");
if (!currentUser) {
    alert("Та эхлээд нэвтэрнэ үү!");
    location.href = "index.html";
}

// Шалгалт ачааллах
window.onload = function () {
    const exams = getExams();
    const id = localStorage.getItem("currentExam");

    if (!exams[id]) {
        alert("Шалгалт олдсонгүй!");
        location.href = "student.html";
        return;
    }

    exam = exams[id];

    // Хэрвээ сурагч өмнө нь өгсөн бол
    let previous = getScores().find(r => r.user === currentUser && r.examTitle === exam.title);
    if (previous) {
        alert("Та энэ шалгалтыг өмнө нь өгсөн байна!\nТаны оноо: " + previous.score);
        location.href = "student.html";
        return;
    }

    document.getElementById("examTitle").innerText = exam.title;

    // Fullscreen mode
    if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
    }

    renderExam();
    startTimer();
};

// Таймер
function startTimer() {
    timer = setInterval(() => {
        if (time <= 0) {
            clearInterval(timer);
            alert("Цаг дууслаа!");
            submitExam();
            return;
        }
        document.getElementById("timer").innerText =
            "⏳ " + Math.floor(time / 60) + " : " + (time % 60).toString().padStart(2, "0");
        time--;
    }, 1000);
}

// Асууултуудыг random дарааллаар гаргах
function shuffleArray(arr) {
    return arr.sort(() => Math.random() - 0.5);
}

function renderExam() {
    const area = document.getElementById("examContent");
    area.innerHTML = "";

    let questions = shuffleArray([...exam.questions]); // copy & shuffle

    questions.forEach((q, i) => {
        let options = shuffleArray([
            {key: "A", text: q.A},
            {key: "B", text: q.B},
            {key: "C", text: q.C},
            {key: "D", text: q.D},
            {key: "F", text: q.F}
        ]);

        area.innerHTML += `
        <div class="question-block">
            <b>${i + 1}. ${q.q}</b><br>
            ${options.map(o => `<label><input type="radio" name="q${i}" value="${o.key}"> ${o.key}) ${o.text}</label><br>`).join('')}
        </div>`;
    });
}

// Шалгалт дуусгах
function submitExam() {
    clearInterval(timer);

    let area = document.getElementById("examContent");
    let allQuestions = area.querySelectorAll(".question-block");

    // Хариулт бүрэн бөглөгдсөн эсэх
    for (let i = 0; i < allQuestions.length; i++) {
        if (!allQuestions[i].querySelector("input[type='radio']:checked")) {
            alert(`Та ${i + 1}-р асуултад хариулаагүй байна!`);
            return;
        }
    }

    // Оноо тооцох
    let scoreCount = 0;

    exam.questions.forEach((q, i) => {
        const selected = document.querySelector(`input[name="q${i}"]:checked`);
        if (selected && selected.value === q.correct) {
            scoreCount++;
        }
    });

    let score = `${scoreCount} / ${exam.questions.length}`;

    // Оноо хадгалах
    saveScore(currentUser, exam.title, score);

    alert("Шалгалт дууслаа! Таны оноо: " + score);

    // Fullscreen гарч ирэх
    if (document.exitFullscreen) {
        document.exitFullscreen();
    }

    location.href = "student.html";
}

// Anti-Cheat: tab/window солиход шалгалт дуусгах
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        alert("Tab солисон тул шалгалт дуусгав.");
        submitExam();
    }
});
