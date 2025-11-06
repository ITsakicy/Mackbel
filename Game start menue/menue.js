document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const optionsBtn = document.getElementById("optionsBtn");
  const settingsBtn = document.getElementById("settingsBtn");
  const exitBtn = document.getElementById("exitBtn");

  // 🎮 Start Game
  startBtn.addEventListener("click", () => {
    document.body.innerHTML = `
      <div class="game-screen">
        <h1>Game Starting...</h1>
        <p>Loading Hollow Night world...</p>
      </div>
    `;
    document.body.style.background = "black";
    setTimeout(() => {
      document.body.innerHTML = `
        <div class="game-screen">
          <h1>Welcome to Hollow Night!</h1>
          <p>(Game would begin here)</p>
          <button onclick="location.reload()" class="button">Return to Menu</button>
        </div>
      `;
    }, 2000);
  });

  // 🔧 Settings
  settingsBtn.addEventListener("click", () => {
    alert("Settings:\n- Graphics: High\n- Controls: Keyboard\n- Resolution: 1920x1080");
  });

  // ❌ Exit
  exitBtn.addEventListener("click", () => {
    const confirmExit = confirm("Are you sure you want to exit?");
    if (confirmExit) {
      document.body.innerHTML = `
        <div class="game-screen">
          <h1>Goodbye, Knight 🕯️</h1>
          <p>Thanks for playing!</p>
        </div>
      `;
      document.body.style.background = "black";
    }
  });
});
// ⚙️ Options
  optionsBtn.addEventListener("click", () => {
    alert("Options Menu:\n- Sound: ON\n- Difficulty: Normal\n- Subtitles: ON");
  });

