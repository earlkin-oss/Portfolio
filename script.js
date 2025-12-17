// DARK MODE
document.getElementById("themeBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
});

// EDIT JOB TITLE
document.getElementById("editJobBtn").addEventListener("click", function () {
    const newTitle = prompt("Enter new job title:");
    if (newTitle) {
        document.getElementById("jobTitle").textContent = newTitle;
    }
});

// TOGGLE SKILLS
document.getElementById("toggleSkillsBtn").addEventListener("click", function () {
    const skills = document.getElementById("skillsSection");
    if (skills.style.display === "none") {
        skills.style.display = "block";
        this.textContent = "Hide Skills";
    } else {
        skills.style.display = "none";
        this.textContent = "Show Skills";
    }
});

// CHARACTER COUNTER
const msgBox = document.getElementById("msgBox");
const counter = document.getElementById("counter");

msgBox.addEventListener("keyup", function () {
    counter.textContent = 200 - msgBox.value.length;
});

// FORM VALIDATION
function validateForm() {
    const name = document.getElementById("nameField").value;
    const email = document.getElementById("emailField").value;

    if (name === "" || email === "") {
        alert("Name and Email are required.");
        return false;
    }

    alert("Message sent successfully!");
    return false;
}

// DATE IN FOOTER
document.getElementById("dateDisplay").textContent =
    "Today is: " + new Date().toDateString();
