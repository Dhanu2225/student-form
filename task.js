
var studentForm = document.getElementById("studentForm");
var studentList = document.getElementById("studentList");

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;
    var age = document.getElementById("age").value;
    var course = document.getElementById("course").value;
    var email = document.getElementById("email").value;

    var genderInput = document.querySelector(
        'input[name="gender"]:checked'
    );

    if (!genderInput) {
        alert("Please select your gender!");
        return;
    }

    var gender = genderInput.value;

    // Create table row
    var tr = document.createElement("tr");

    var details = [name, age, course, gender, email];

    details.forEach(function(detail) {

        var td = document.createElement("td");

        td.textContent = detail;

        tr.appendChild(td);

    });

    // Create Delete button
    var actionTd = document.createElement("td");

    var deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";

    deleteBtn.className = "deleteBtn";

    deleteBtn.addEventListener("click", function() {
        tr.remove();
    });

    actionTd.appendChild(deleteBtn);

    tr.appendChild(actionTd);

    // Add row to table
    studentList.appendChild(tr);

    // Clear form
    studentForm.reset();

    console.log("Student added successfully!");

});
