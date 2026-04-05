document.addEventListener("DOMContentLoaded", () => {

  const advancedTools = ["trigonometry", "calculus", "statistics", "percentage"];

  advancedTools.forEach(tool => {
    const btn = document.querySelector(`[data-tool='${tool}']`);
    if (btn) {
      btn.addEventListener("click", () => {

        if (!canUseTool(tool)) {
          alert("Your usage limit is over for this tool! Upgrade to Pro for unlimited access.");
          return;
        }
        recordUsage(tool);
        updateToolUI();

        // Update usage display for advanced tools if needed
        const usageDisplay = document.getElementById("usageCount");
        if (usageDisplay && tool !== "percentage") {
          let user = getUser();
          usageDisplay.innerText = Math.min(user.usage[tool] || 0, 5);
        }

        alert(`${tool.charAt(0).toUpperCase() + tool.slice(1)} tool used ✅`);
      });
    }
  });

});