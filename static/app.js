const API_URL = "/api/students";

document.addEventListener("DOMContentLoaded", () => {
  const studentTableBody = document.querySelector("#studentTable tbody");
  const studentForm = document.querySelector("#studentForm");

  // Load students
  async function loadStudents() {
    const res = await fetch(API_URL);
    const students = await res.json();
    studentTableBody.innerHTML = "";
    students.forEach(student => {
      const row = document.createElement("tr");
      row.innerHTML = `
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.roll}</td>
        <td>${student.grade}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">Delete</button>
        </td>
      `;
      studentTableBody.appendChild(row);
    });
  }

  // Add student
  studentForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.querySelector("#name").value;
    const roll = document.querySelector("#roll").value;
    const grade = document.querySelector("#grade").value;

    await fetch(API_URL, {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ name, roll, grade })
    });

    studentForm.reset();
    loadStudents();
  });

  // Delete student
  window.deleteStudent = async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadStudents();
  };

  loadStudents();
});
