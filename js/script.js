// script.js

// Example button event
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("btnTest");
  if (btn) {
    btn.addEventListener("click", () => {
      alert("Button clicked! Event-driven JS is working.");
    });
  }
});

// API placeholder function
async function getData() {
  try {
    const response = await fetch("https://api.example.com/data"); // placeholder URL
    const data = await response.json();
    console.log("API data:", data);
  } catch (error) {
    console.error("API call failed:", error);
  }
}
