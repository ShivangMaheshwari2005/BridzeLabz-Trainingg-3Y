const API = "http://localhost:3002/employees";
const list = document.getElementById("employees");
const errorBox = document.getElementById("error");

function loadEmployees() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", API);
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      list.innerHTML = "";
      JSON.parse(xhr.responseText).forEach(renderEmployee);
    } else { list.textContent = "Unable to load employees."; }
  };
  xhr.onerror = () => list.textContent = "Network error while loading employees.";
  xhr.send();
}

function renderEmployee(employee) {
  const row = document.createElement("div");
  row.className = "employee";
  const info = document.createElement("span");
  const button = document.createElement("button");
  function paint() {
    info.innerHTML = "";
    const name = document.createElement("strong");
    name.textContent = employee.name + " — ";
    const status = document.createElement("span");
    status.textContent = employee.status;
    status.className = employee.status;
    info.append(name, status);
    button.textContent = employee.status === "active" ? "Set Inactive" : "Set Active";
  }
  button.onclick = function () {
    const oldStatus = employee.status;
    const newStatus = oldStatus === "active" ? "inactive" : "active";
    employee.status = newStatus; paint(); errorBox.textContent = "";
    const xhr = new XMLHttpRequest();
    xhr.open("PATCH", API + "/" + employee.id);
    xhr.setRequestHeader("Content-Type", "application/json");
    xhr.onload = function () {
      if (xhr.status < 200 || xhr.status >= 300) {
        employee.status = oldStatus; paint();
        errorBox.textContent = "Update failed. Status has been reverted.";
      }
    };
    xhr.onerror = function () {
      employee.status = oldStatus; paint();
      errorBox.textContent = "Network error. Status has been reverted.";
    };
    xhr.send(JSON.stringify({ status: newStatus }));
  };
  row.append(info, button); list.appendChild(row); paint();
}
loadEmployees();