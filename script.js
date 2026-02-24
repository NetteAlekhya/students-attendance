const nameInput = document.getElementById("studentName")
const dateInput = document.getElementById("attendanceDate")
const tableBody = document.querySelector("#attendanceTable tbody");

let student =[];
let rollNo=1;

window.onload=function () {
    const savedData = localStorage.getItem("student");
    if(savedData){
        student = JSON.parse(savedData);
        rollNo = student[student.length -1].roll + 1;
    };   

    setTodayDate();
    displaystudent();
}

function setTodayDate(){
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today
    dateInput.addEventListener("change", displaystudent)
}

function savedData(){
    localStorage.setItem("student", JSON.stringify(student));
}

function addStudent() {
    const name = nameInput.value.trim();

    if (name === '') {
        alert("Student name is required");
        return;
    }

    const newStudent ={
        roll: rollNo,
        name:name,
        attendance:{}
    };

    student.push(newStudent)
    rollNo++;
    nameInput.value=""

    savedData();
    displaystudent();
}

function displaystudent() {
    tableBody.innerHTML= "";
    const selectedDate = dateInput.value;

    student.forEach((student) => {
        let status = student.attendance[selectedDate] || "Not Marked";

        const row = document.createElement("tr")

         row.innerHTML = `
            <td> ${student.roll}</td>
            <td> ${student.name}</td>
            <td> 
                <span class="${status === 'Present' ? 'present': status === 'Absent' ? 'absent' : "" }">${status}</span><br>
                <button class="status-btn present-btn" onclick="markAttendance(${student.roll}, 'Present')">Present</button>
                <button class="status-btn absent-btn" onclick="markAttendance(${student.roll}, 'Absent')">Absent</button>
            </td>

            <td>
            <button class="edit-btn" onclick="editStudent(${student.roll})">Edit</button>
                <button class="delete-btn" onclick="deleteStudent(${student.roll})">Delete</button>
            </td>
        
        `;

        tableBody.appendChild(row)
    });
}

function markAttendance(roll, status){
    const selectedDate = dateInput.value;
    const foundstudent = student.find(student => student.roll === roll)

    if (foundstudent) {
        foundstudent.attendance[selectedDate] = status;
    }

    savedData();
    displaystudent();
}

function editStudent(roll) {
    const stu = student.find(s => s.roll === roll);

    if (!stu) return;

    const newName = prompt("Enter new student name:", stu.name);

    if (newName && newName.trim() !== "") {
        stu.name = newName.trim();
        savedData();
        displaystudent();
    }
}

function deleteStudent(roll) {
    if (!confirm("Are you sure you want to delete this student?")) return;

    student = student.filter(s => s.roll !== roll);

    savedData();
    displaystudent();
}

    
