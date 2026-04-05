// =====================
// TOOL CONFIGURATION
// =====================
const toolLimits = {
  basic: 5,    // Basic tools free answers
  advanced: 2, // Advanced tools free answers
  cooldown: 20 // seconds cooldown
};

const basicTools = ["algebra", "arithmetic", "geometry"];
const advancedTools = ["trigonometry", "calculus", "statistics"];
const alwaysFree = ["percentage"];

// =====================
// GET USER (Safe)
// =====================
function getUser() {
  try {
    const user = localStorage.getItem("user");
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
}

// =====================
// SAVE USER
// =====================
function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// =====================
// FREE USAGE STORAGE (for guests)
// =====================
function getGuestUsage() {
  let usage = sessionStorage.getItem("guestUsage");
  return usage ? JSON.parse(usage) : {};
}

function saveGuestUsage(usage) {
  sessionStorage.setItem("guestUsage", JSON.stringify(usage));
}

// =====================
// CAN USE TOOL
// =====================
function canUseTool(toolName) {
  let user = getUser();

  // Always free tool
  if (alwaysFree.includes(toolName)) return true;

  // Logged-in user
  if (user) {
    if (!user.usage) user.usage = {};
    if (!user.usage[toolName]) user.usage[toolName] = 0;

    // Pro user → unlimited
    if (user.plan === "pro") return true;

    // Determine limit
    const limit = basicTools.includes(toolName) ? toolLimits.basic : toolLimits.advanced;
    return user.usage[toolName] < limit;
  }

  // Guest user (sessionStorage)
  let guestUsage = getGuestUsage();
  if (!guestUsage[toolName]) guestUsage[toolName] = { used: 0, lastTime: 0 };

  const now = Math.floor(Date.now() / 1000); // seconds
  const cooldown = toolLimits.cooldown;

  const limit = basicTools.includes(toolName) ? toolLimits.basic : toolLimits.advanced;
  const used = guestUsage[toolName].used;
  const lastTime = guestUsage[toolName].lastTime;

  if (used < limit) return true;
  if (now - lastTime >= cooldown) return true; // cooldown passed

  return false; // locked
}

// =====================
// RECORD USAGE
// =====================
function recordUsage(toolName) {
  let user = getUser();

  // Always free tool → no limit
  if (alwaysFree.includes(toolName)) return;

  const now = Math.floor(Date.now() / 1000);

  if (user) {
    if (!user.usage) user.usage = {};
    if (!user.usage[toolName]) user.usage[toolName] = 0;
    user.usage[toolName]++;
    saveUser(user);
  } else {
    let guestUsage = getGuestUsage();
    if (!guestUsage[toolName]) guestUsage[toolName] = { used: 0, lastTime: 0 };
    guestUsage[toolName].used++;
    guestUsage[toolName].lastTime = now;
    saveGuestUsage(guestUsage);
  }
}

// =====================
// SHOW LIMIT MESSAGE
// =====================
function showLimitMessage(toolName) {
  let msg = alwaysFree.includes(toolName) ? "" : "Free limit reached! Please wait 20s or sign up for unlimited access.";
  let el = document.getElementById("limitMsg");
  if (el) {
    el.innerText = msg;
  } else if (msg) {
    alert(msg);
  }
}

// =====================
// UPDATE TOOL UI
// =====================
function updateToolUI() {
  const tools = document.querySelectorAll("[data-tool]");
  const user = getUser();
  const now = Math.floor(Date.now() / 1000);
  const guestUsage = getGuestUsage();

  tools.forEach(tool => {
    const name = tool.dataset.tool;

    // Always free
    if (alwaysFree.includes(name)) {
      tool.classList.remove("locked");
      tool.disabled = false;
      return;
    }

    // Guest
    if (!user) {
      let usage = guestUsage[name] || { used: 0, lastTime: 0 };
      const limit = basicTools.includes(name) ? toolLimits.basic : toolLimits.advanced;

      if (usage.used < limit) {
        tool.classList.remove("locked");
        tool.disabled = false;
      } else {
        const remaining = toolLimits.cooldown - (now - usage.lastTime);
        if (remaining <= 0) {
          tool.classList.remove("locked");
          tool.disabled = false;
        } else {
          tool.classList.add("locked");
          tool.disabled = true;
        }
      }
      return;
    }

    // Logged-in
    if (!canUseTool(name)) {
      tool.classList.add("locked");
      tool.disabled = true;
    } else {
      tool.classList.remove("locked");
      tool.disabled = false;
    }
  });
}

// =====================
// OPEN TOOL (with checks)
// =====================
function openTool(name) {
  if (canUseTool(name)) {
    recordUsage(name);
    updateToolUI();
    window.location.href = name + ".html";
  } else {
    showLimitMessage(name);
  }
}

// =====================
// UPGRADE TO PRO
// =====================
function upgradePro() {
  let user = getUser();
  if (!user) return;

  user.plan = "pro";
  saveUser(user);
  updateToolUI();
  alert("🎉 You are now PRO! Unlimited access unlocked.");
}

// =====================
// INIT UI ON LOAD
// =====================
document.addEventListener("DOMContentLoaded", () => {
  updateToolUI();
});