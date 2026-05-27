function toggleSidebar() {
    const layout = document.getElementById("layout");
    layout.classList.toggle("collapsed");
    localStorage.setItem("sidebarCollapsed", layout.classList.contains("collapsed"));
}

document.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("sidebarCollapsed") === "true") {
        const layout = document.getElementById("layout");

        // kill transitions instantly, apply class, then restore
        layout.classList.add("no-transition");
        layout.classList.add("collapsed");

        // force browser to apply the class before re-enabling transitions
        layout.offsetHeight;

        layout.classList.remove("no-transition");
    }
});