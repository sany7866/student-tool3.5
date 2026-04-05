async function solveAlgebra() {
  const user = getUser();
  if (!user) {
    alert("Please login first!");
    window.location.href = "login.html";
    return;
  }

  if (!canUseTool("algebra")) return; // usage check

  let eqInput = document.getElementById("equation").value.trim();
  const fileInput = document.getElementById("eqImage").files[0];

  // 1️⃣ OCR from image if uploaded
  if (fileInput) {
    eqInput = await readImageOCR(fileInput);
  }

  if (!eqInput) {
    alert("Enter equation or upload image!");
    return;
  }

  // 2️⃣ Solve simple linear ax+b=c
  const match = eqInput.match(/([+-]?\d*)x\s*([+-]\s*\d+)?\s*=\s*([+-]?\d+)/);

  if (!match) {
    alert("Invalid format! Use ax+b=c");
    return;
  }

  const a = parseInt(match[1] || "1");
  const b = parseInt((match[2] || "0").replace(/\s+/g, ""));
  const c = parseInt(match[3]);
  const x = (c - b) / a;

  // 3️⃣ Show result
  document.getElementById("result").innerHTML = `<strong>✅ Solution:</strong> x = ${x}`;

  // 4️⃣ Step-by-step explanation
  document.getElementById("steps").innerHTML = `
    <p><strong>Step 1:</strong> Start with equation: ${eqInput}</p>
    <p><strong>Step 2:</strong> Move constant to right: ${a}x = ${c - b}</p>
    <p><strong>Step 3:</strong> Divide by coefficient: x = (${c - b}) / ${a} = ${x}</p>
  `;

  // 5️⃣ Record usage
  recordUsage("algebra");
}

// OCR function using Tesseract.js
async function readImageOCR(file) {
  const worker = Tesseract.createWorker({
    logger: m => console.log(m), // optional progress
  });
  await worker.load();
  await worker.loadLanguage("eng");
  await worker.initialize("eng");
  const { data: { text } } = await worker.recognize(file);
  await worker.terminate();

  return text.replace(/\s+/g, ""); // remove spaces
}