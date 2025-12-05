// ---------------------------
// ШАЛГАЛТУУД (EXAMS)
// ---------------------------

// Бүх шалгалтыг авах
function getExams() {
    return JSON.parse(localStorage.getItem("exams") || "[]");
}

// Шалгалтуудыг хадгалах
function saveExams(data) {
    localStorage.setItem("exams", JSON.stringify(data));
}



// ---------------------------
// СУРАГЧДЫН ОНОО (RESULTS)
// ---------------------------

// Оноог хадгалах
function saveScore(user, examTitle, score) {
    let results = JSON.parse(localStorage.getItem("examResults") || "[]");

    results.push({
        user,
        examTitle,
        score,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("examResults", JSON.stringify(results));
}

// Бүх авсан оноог дуудах
function getScores() {
    return JSON.parse(localStorage.getItem("examResults") || "[]");
}
