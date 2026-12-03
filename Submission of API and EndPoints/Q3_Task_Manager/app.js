const API = "http://localhost:3003/tasks";
function loadTasks() {
  const filter = $("#filter").val();
  let params = {};
  if (["low", "medium", "high"].includes(filter)) params.priority = filter;
  if (filter === "completed") params.completed = true;
  $("#tasks").text("Loading...");
  $.ajax({ url: API, method: "GET", data: params })
    .done(function (tasks) {
      $("#tasks").empty();
      if (!tasks.length) { $("#tasks").text("No tasks found."); return; }
      tasks.forEach(task => {
        const checked = task.completed ? "checked" : "";
        const done = task.completed ? "done" : "";
        $("#tasks").append(`<div class="task"><label><input type="checkbox" class="complete" data-id="${task.id}" ${checked}> <span class="${done}">${task.title}</span></label><small> — ${task.priority} priority</small></div>`);
      });
    }).fail(() => $("#tasks").text("Could not load tasks."));
}
$("#filter").on("change", loadTasks);
$("#tasks").on("change", ".complete", function () {
  const checkbox = $(this), id = checkbox.data("id"), completed = checkbox.is(":checked");
  checkbox.prop("disabled", true);
  $.ajax({ url: API + "/" + id, method: "PATCH", contentType: "application/json", data: JSON.stringify({ completed }) })
    .done(loadTasks)
    .fail(function () { checkbox.prop("checked", !completed).prop("disabled", false); alert("Could not update task."); });
});
loadTasks();