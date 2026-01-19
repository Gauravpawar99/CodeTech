chrome.storage.local.get(["timeData"], (result) => {
  const list = document.getElementById("list");
  const data = result.timeData || {};

  for (let site in data) {
    const li = document.createElement("li");
    li.textContent = `${site}: ${data[site]} sec`;
    list.appendChild(li);
  }
});
