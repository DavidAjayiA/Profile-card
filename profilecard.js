// --- TIME ---
const userTimeEl = document.getElementById("user-time");

function updateTime() {
  if (userTimeEl) {
    const now = new Date();

    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    const milliseconds = String(now.getMilliseconds()).padStart(3, "0");

    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    hours = String(hours).padStart(2, "0");

    userTimeEl.textContent = `${hours}:${minutes}:${seconds}.${milliseconds} ${ampm}`;
  } else {
    console.error("❌ #user-time not found in DOM");
  }
}

setInterval(updateTime, 50);
updateTime();
