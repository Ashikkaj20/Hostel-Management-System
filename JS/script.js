// Student Login Button
const studentBtn = document.getElementById("studentBtn");

if (studentBtn) {
    studentBtn.addEventListener("click", function () {
        window.location.href = "student_login.html";
    });
}

// Admin Login Button
const adminBtn = document.getElementById("adminBtn");

if (adminBtn) {
    adminBtn.addEventListener("click", function () {
        window.location.href = "admin_login.html";
    });
}

// Student Login Form
const studentForm = document.getElementById("studentLoginForm");

if (studentForm) {
    studentForm.addEventListener("submit", function (event) {
        event.preventDefault();
        window.location.href = "student-dashboard.html";
        // Later we'll replace this with:
        // window.location.href = "student-dashboard.html";
    });
}

// Admin Login Form
const adminForm = document.getElementById("adminLoginForm");

if (adminForm) {
    adminForm.addEventListener("submit", function (event) {
        event.preventDefault();
        window.location.href = "admin-dashboard.html";
        // Later we'll replace this with:
        // window.location.href = "admin-dashboard.html";
    });
}