const API_URL = "http://localhost:8081/api/students";

const studentForm = document.getElementById("studentForm");
const tableBody = document.getElementById("studentTableBody");
const submitBtn = document.getElementById("submitBtn");

let editStudentId = null;

// Load students on page load
document.addEventListener("DOMContentLoaded", getAllStudents);

// GET all students
function getAllStudents() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
            tableBody.innerHTML = "";
            data.forEach(student => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.email}</td>
                    <td>${student.course}</td>
                    <td>
                        <button onclick="editStudent(${student.id}, '${student.name}', '${student.email}', '${student.course}')">Edit</button>
                        <button onclick="deleteStudent(${student.id})">Delete</button>
                    </td>
                `;

                tableBody.appendChild(row);
            });
        });
}

// ADD or UPDATE student
studentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("errorMsg").innerText = "";

    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    const method = editStudentId ? "PUT" : "POST";
    const url = editStudentId ? `${API_URL}/${editStudentId}` : API_URL;

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(async response => {
        if (!response.ok) {
            const errorData = await response.json();
            document.getElementById("errorMsg").innerText =
                Object.values(errorData).join(", ");
            return;
        }
        resetForm();
        getAllStudents();
    })
    .catch(() => {
        document.getElementById("errorMsg").innerText =
            "Server error. Please try again.";
    });
});


// EDIT student (fill form)
function editStudent(id, name, email, course) {
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("course").value = course;

    editStudentId = id;
    submitBtn.innerText = "Update Student";
}

// DELETE student
function deleteStudent(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => getAllStudents());
}

// Reset form
function resetForm() {
    studentForm.reset();
    editStudentId = null;
    submitBtn.innerText = "Add Student";
}
