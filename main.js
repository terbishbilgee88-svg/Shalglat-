// ------------------------- LOGIN -------------------------
function login() {
    const role = document.getElementById("role").value;
    const user = document.getElementById("username").value.trim();
    const pass = document.getElementById("password").value.trim();

    let students = JSON.parse(localStorage.getItem("students")) || [];

    // ---- ADMIN LOGIN ----
    if (role === "admin") {
        if (user === "admin" && pass === "admin123") {
            location.href = "admin.html";
            return;
        }
        return alert("Админ нэр эсвэл нууц үг буруу!");
    }

    // ---- STUDENT LOGIN ----
    let found = students.find(s => s.username === user && s.password === pass);

    if (!found) {
        return alert("Сурагчийн нэр эсвэл нууц үг буруу!");
    }

    localStorage.setItem("currentUser", user);

    location.href = "student.html";   // ← БУРУУГ ЗАССАН !!!
}



// ------------------------- REGISTER STUDENT -------------------------
function registerStudent() {
    let name = document.getElementById("regName").value.trim();
    let pass = document.getElementById("regPass").value.trim();

    if (!name || !pass) {
        alert("Бүх талбарыг бөглөнө үү!");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    if (students.some(s => s.username === name)) {
        alert("Энэ нэртэй сурагч бүртгэлтэй байна!");
        return;
    }

    students.push({ username: name, password: pass });
    localStorage.setItem("students", JSON.stringify(students));

    alert("Амжилттай бүртгэгдлээ!");

    localStorage.setItem("currentUser", name);

    location.href = "student.html";   // ← БУРУУ sdudent ЗАССАН
}
