const API = "http://localhost:3005/timetable";
async function loadTimetable() {
  const day = document.getElementById("day").value;
  const output = document.getElementById("schedule");
  output.textContent = "Loading...";
  try {
    const response = await fetch(`${API}?day=${encodeURIComponent(day)}`);
    if (!response.ok) throw new Error("Request failed");
    const classes = await response.json();
    output.innerHTML = "";
    if (!classes.length) { output.textContent = "No classes today."; return; }
    classes.forEach(item => {
      const card = document.createElement("div"); card.className = "class";
      const title = document.createElement("h3"); title.textContent = item.subject;
      const faculty = document.createElement("p"); faculty.textContent = "Faculty: " + item.faculty;
      const time = document.createElement("p"); time.textContent = "Time: " + item.time;
      card.append(title, faculty, time); output.appendChild(card);
    });
  } catch (error) { output.textContent = "Could not load timetable."; }
}
document.getElementById("day").addEventListener("change", loadTimetable);
loadTimetable();