const base = "http://localhost:3004";
const endpoints = ["users", "orders", "products"];
async function loadDashboard() {
  const results = await Promise.allSettled(endpoints.map(name =>
    fetch(`${base}/${name}`).then(response => {
      if (!response.ok) throw new Error(name + " request failed");
      return response.json();
    })
  ));
  let failed = false;
  results.forEach((result, index) => {
    const target = document.getElementById(endpoints[index]);
    target.className = "number";
    if (result.status === "fulfilled") target.textContent = result.value.length;
    else { target.textContent = "—"; failed = true; }
  });
  if (failed) document.getElementById("warning").textContent = "Some data could not be loaded.";
}
loadDashboard();