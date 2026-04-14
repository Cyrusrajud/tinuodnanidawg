const SERVER_URL = "http://localhost:3000/attendance";

window.onload = loadData;

async function loadData() {
    try {
        const response = await fetch(SERVER_URL);
        const data = await response.json();
        displayAttendance(data);
    } catch (err) {
        console.error("Could not connect to server:", err);
    }
}

async function submitData() {
    let name = document.getElementById("name").value;
    let dept = document.getElementById("dept").value;
    let id = document.getElementById("id").value;

    if (!name || !dept || !id) return alert("Please fill all fields!");

    const newEntry = { name, dept, id };

    try {
        const response = await fetch(SERVER_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newEntry)
        });

        if (response.ok) {
            console.log("Success: Sent to server");
            document.getElementById("name").value = "";
            document.getElementById("dept").value = "";
            document.getElementById("id").value = "";
            loadData(); // This refreshes the table
        }
    } catch (err) {
        alert("Server is not running! Check your VS Code Terminal.");
    }
}

function displayAttendance(data) {
    let table = document.getElementById("table");
    // Keeps the header and clears the rows
    table.innerHTML = `<tr><th>Name</th><th>Department</th><th>Student ID</th></tr>`;
    
    data.forEach(item => {
        let row = table.insertRow();
        row.insertCell(0).innerText = item.name;
        row.insertCell(1).innerText = item.dept;
        row.insertCell(2).innerText = item.id;
    });
}