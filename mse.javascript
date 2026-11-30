let students = [];

function addStudent() {

    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Please enter student name");
        return;
    }

    let student = {
         name: name,
        status: "Not Marked"
    };

    students.push(student);

    document.getElementById("name").value = "";

    displayStudents();
}

function displayStudents() {

    let list = document.getElementById("studentList");
    list.innerHTML = "";

    for (let i = 0; i < students.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = students[i].name + " - " + students[i].status;

        let p = document.createElement("button");
        p.innerHTML = "Present";

        if (students[i].status == "Present") {
            p.className = "selected";
        }

        p.onclick = function() {
            students[i].status = "Present";
            displayStudents();
        };

        let a = document.createElement("button");
        a.innerHTML = "Absent";

        if (students[i].status == "Absent") {
            a.className = "selected";
        }

        a.onclick = function() {
            students[i].status = "Absent";
            displayStudents();
        };

        let r = document.createElement("button");
        r.innerHTML = "Remove";

        r.onclick = function() {
            students.splice(i, 1);
            displayStudents();
        };

        li.appendChild(p);
        li.appendChild(a);
        li.appendChild(r);

        list.appendChild(li);
    }

    countAttendance();
}

function countAttendance() {

    let p = 0;
    let a = 0;

    for (let i = 0; i < students.length; i++) {

        if (students[i].status == "Present") {
            p++;
        }

        else if (students[i].status == "Absent") {
            a++;
        }
    }

    document.getElementById("present").innerHTML = p;

    document.getElementById("absent").innerHTML = a;
}