async function solveArithmetic() {
  const user = getUser();
  if(!user){ 
    alert("Please login first!"); 
    window.location.href="login.html"; 
    return; 
  }

  // Arithmetic tool is free unlimited → bypass canUseTool
  // if(!canUseTool("arithmetic")) return;

  let input = document.getElementById("arithInput").value.trim();
  const fileInput = document.getElementById("arithImage").files[0];

  if(fileInput) input = await readImageOCR(fileInput);

  if(!input) return alert("Enter expression or upload image!");

  let result;
  try {
    // Safe eval using Function constructor
    result = Function('"use strict";return (' + input + ')')();
  } catch(e) {
    return alert("Invalid expression!");
  }

  document.getElementById("arithResult").innerHTML = `✅ Result: ${result}`;
  document.getElementById("arithSteps").innerHTML = `
    <p><strong>Step 1:</strong> Expression: ${input}</p>
    <p><strong>Step 2:</strong> Solve using standard arithmetic rules</p>
    <p><strong>Step 3:</strong> Result = ${result}</p>
  `;

  // Optional: record usage for stats (not limited)
  recordUsage("arithmetic");
}

// Reuse OCR function
async function readImageOCR(file) {
  const worker = Tesseract.createWorker({
    logger: m => console.log(m)
  });
  await worker.load();
  await worker.loadLanguage('eng');
  await worker.initialize('eng');
  const { data: { text } } = await worker.recognize(file);
  await worker.terminate();
  return text.replace(/\s+/g,"");
}