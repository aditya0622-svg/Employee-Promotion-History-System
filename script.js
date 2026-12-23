// Employee Data
let employees = JSON.parse(
    localStorage.getItem("employees")
) || [];

// Save Data
function saveData() {
    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );
}

// Navigation
function showSection(sectionName) {

    const sections = document.querySelectorAll("main section");

    sections.forEach(section => {
        section.hidden = true;
    });

    document.getElementById(sectionName).hidden = false;

    updateDashboard();
    displayEmployees();
}

// Add Employee
document.getElementById("employeeForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("employeeID").value;

    // Check duplicate ID
    if (employees.some(emp => emp.employeeID === id)) {
        alert("Employee ID already exists!");
        return;
    }

    const employee = {

        employeeID: id,

        employeeName:
        document.getElementById("employeeName").value,

        department:
        document.getElementById("department").value,

        designation:
        document.getElementById("designation").value,

        salary:
        Number(document.getElementById("salary").value),

        previousDesignation: "",

        newDesignation: "",

        promotionDate: "",

        revisedSalary: null
    };

    employees.push(employee);

    saveData();

    alert("Employee Added Successfully!");

    this.reset();

    updateDashboard();
});

// Employee Promotion
document.getElementById("promotionForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const id = document.getElementById("promotionID").value;

    const employee = employees.find(
        emp => emp.employeeID === id
    );

    if (!employee) {
        alert("Employee Not Found!");
        return;
    }

    const newDesignation =
    document.getElementById("newDesignation").value;

    const promotionDate =
    document.getElementById("promotionDate").value;

    const revisedSalary =
    Number(document.getElementById("revisedSalary").value);

    if (revisedSalary <= 0) {
        alert("Enter a valid salary!");
        return;
    }

    employee.previousDesignation = employee.designation;

    employee.newDesignation = newDesignation;

    employee.designation = newDesignation;

    employee.promotionDate = promotionDate;

    employee.revisedSalary = revisedSalary;

    employee.salary = revisedSalary;

    saveData();

    alert("Promotion Updated Successfully!");

    this.reset();

    updateDashboard();
});

// Dashboard
function updateDashboard() {

    document.getElementById("total").textContent =
    employees.length;

    const promotedCount = employees.filter(
        emp => emp.promotionDate !== ""
    ).length;

    document.getElementById("promoted").textContent =
    promotedCount;
}

// Display Employee Records
function displayEmployees() {

    const records = document.getElementById("employeeRecords");

    const search = document.getElementById("searchEmployee");

    const keyword = search ? search.value.toLowerCase() : "";

    records.innerHTML = "";

    const filteredEmployees = employees.filter(emp =>
        emp.employeeName.toLowerCase().includes(keyword) ||
        emp.employeeID.toLowerCase().includes(keyword)
    );

    if (filteredEmployees.length === 0) {
        records.textContent = "No Employee Found.";
        return;
    }

    filteredEmployees.forEach(emp => {

        const card = document.createElement("div");

        card.style.padding = "15px";
        card.style.marginBottom = "15px";
        card.style.border = "1px solid #ddd";
        card.style.borderRadius = "8px";

        card.innerHTML = `
            <h3>${emp.employeeName}</h3>
            <p>Employee ID: ${emp.employeeID}</p>
            <p>Department: ${emp.department}</p>
            <p>Designation: ${emp.designation}</p>
            <p>Salary: ₹${emp.salary}</p>
            <button class="editBtn">Edit Employee</button>
            <button class="deleteBtn">Delete Employee</button>
        `;

        card.querySelector(".editBtn").onclick = () =>
            editEmployee(emp.employeeID);

        card.querySelector(".deleteBtn").onclick = () =>
            deleteEmployee(emp.employeeID);

        records.appendChild(card);
    });
}

// Edit Employee
function editEmployee(id) {

    const emp = employees.find(e => e.employeeID === id);

    if (!emp) return;

    const name = prompt("Enter Employee Name:", emp.employeeName);
    if (name === null || !name.trim()) return;

    const department = prompt("Enter Department:", emp.department);
    if (department === null || !department.trim()) return;

    const designation = prompt("Enter Designation:", emp.designation);
    if (designation === null || !designation.trim()) return;

    const salary = prompt("Enter Salary:", emp.salary);
    if (salary === null || salary.trim() === "" ||
        !Number.isFinite(Number(salary)) || Number(salary) <= 0) {
        alert("Enter valid salary.");
        return;
    }

    emp.employeeName = name.trim();
    emp.department = department.trim();
    emp.designation = designation.trim();
    emp.salary = Number(salary);

    saveData();
    displayEmployees();
    updateDashboard();

    alert("Employee Updated Successfully!");
}

// Delete Employee
function deleteEmployee(id) {

    if (!confirm("Are you sure you want to delete this employee?")) {
        return;
    }

    employees = employees.filter(emp => emp.employeeID !== id);

    saveData();
    displayEmployees();
    updateDashboard();

    alert("Employee Deleted Successfully!");
}
function downloadPDF() {

    if (employees.length === 0) {
        alert("No Employee Records Available!");
        return;
    }

    window.print();
}