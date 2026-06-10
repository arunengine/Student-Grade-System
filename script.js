function checkGrade() {

    let studentName = document.getElementById("studentName").value;
    let mark = Number(document.getElementById("mark").value);

    let grade = "";

    if (mark >= 90) {
        grade = "Grade A";
    }
    else if (mark >= 75) {
        grade = "Grade B";
    }
    else if (mark >= 50) {
        grade = "Grade C";
    }
    else {
        grade = "Fail";
    }

    document.getElementById("result").innerText =
        "Student: " + studentName + " | Result: " + grade;
}