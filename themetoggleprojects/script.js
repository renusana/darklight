// add dynamically theme toggle 

const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

/* LOAD SAVED THEME */
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    body.classList.add("dark");
    toggleBtn.textContent = "☀️";
} else {
    toggleBtn.textContent = "🌙";
}

/* TOGGLE THEME */
toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    }
});
