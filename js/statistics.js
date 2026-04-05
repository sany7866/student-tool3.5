// Advanced Statistics Solver
async function solveStatistics() {
  const user = getUser();
  if(!user){ alert("Please login first!"); window.location.href="login.html"; return; }
  if(!canUseTool("statistics")) return;

  let input = document.getElementById("statsInput").value.trim();
  const imageFile = document.getElementById("statsImage").files[0];

  // OCR if image uploaded
  if(imageFile) input = await readImageOCR(imageFile);
  if(!input) return alert("Please type or upload a problem!");

  try {
    // Convert input to array of numbers
    let numbers = input.split(',').map(x => parseFloat(x.trim()));
    if(numbers.some(isNaN)) throw "Invalid input! Use comma-separated numbers.";

    // Compute mean
    let sum = numbers.reduce((a,b)=>a+b,0);
    let mean = sum / numbers.length;

    // Show result
    document.getElementById("result").innerText = `✅ Mean = ${mean.toFixed(2)}`;
    document.getElementById("steps").innerHTML = `
      <p>Step 1: Identify numbers: ${numbers.join(', ')}</p>
      <p>Step 2: Compute sum: ${sum}</p>
      <p>Step 3: Divide sum by count (${numbers.length}) → Mean = ${mean.toFixed(2)}</p>
    `;

    recordUsage("statistics");

  } catch(err) {
    document.getElementById("result").innerText = "❌ " + err;
    document.getElementById("steps").innerHTML = "";
  }
}

// OCR function using Tesseract.js
async function readImageOCR(file){
  const worker = Tesseract.createWorker();
  await worker.load();
  await worker.loadLanguage("eng");
  await worker.initialize("eng");
  const {data:{text}} = await worker.recognize(file);
  await worker.terminate();
  return text.replace(/\s+/g,"").replace(/;/g,","); // normalize numbers
}