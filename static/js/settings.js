function loadSettings() {

    document.getElementById("businessName").value =
        localStorage.getItem("businessName") || "";

    document.getElementById("businessGST").value =
        localStorage.getItem("businessGST") || "";

    document.getElementById("businessPhone").value =
        localStorage.getItem("businessPhone") || "";

    document.getElementById("businessAddress").value =
        localStorage.getItem("businessAddress") || "";
}

function saveSettings(e) {

    e.preventDefault();

    localStorage.setItem(
        "businessName",
        document.getElementById("businessName").value
    );

    localStorage.setItem(
        "businessGST",
        document.getElementById("businessGST").value
    );

    localStorage.setItem(
        "businessPhone",
        document.getElementById("businessPhone").value
    );

    localStorage.setItem(
        "businessAddress",
        document.getElementById("businessAddress").value
    );

    alert("Settings Saved Successfully");
}

document
    .getElementById("settingsForm")
    .addEventListener("submit", saveSettings);

window.onload = loadSettings;