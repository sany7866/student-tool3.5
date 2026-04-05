// Advanced Trigonometry Solver
async function solveTrigonometry() {
  const user = getUser();
  if(!user){ 
    alert("Please login first!"); 
    window.location.href="login.html"; 
    return; 
  }

  if(!canUseTool("trigonometry")) return;

  let input = document.getElementById("trigInput").value.trim();
  const imageFile = document.getElementById("trigImage").files[0];

  // OCR if image uploaded
  if(imageFile) input = await readImageOCR(imageFile);
  if(!input) return alert("Enter problem or upload image!");

  input = input.toLowerCase().replace(/\s+/g,"");

  let result = "";
  let steps = "";

  try {
    // Example: sin(30), cos(60), tan(45)
    const funcMatch = input.match(/(sin|cos|tan)\(?(\d+)\)?/);
    if(funcMatch){
      const func = funcMatch[1];
      const angle = parseFloat(funcMatch[2]);
      let value = 0;

      if(func==="sin") value = Math.sin(angle * Math.PI / 180);
      else if(func==="cos") value = Math.cos(angle * Math.PI / 180);
      else if(func==="tan") value = Math.tan(angle * Math.PI / 180);

      result = `${func}(${angle}°) = ${value.toFixed(4)}`;
      steps = `
        <p>Step 1: Identify function: ${func}</p>
        <p>Step 2: Convert angle to radians: θ = ${angle} × π/180 = ${(angle*Math.PI/180).toFixed(4)} rad</p>
        <p>Step 3: Compute value: ${result}</p>
      `;
    }
    else throw "Invalid format! Use sin(angle), cos(angle), or tan(angle)";
  } catch(err) {
    result = "❌ " + err;
    steps = "";
  }

  document.getElementById("result").innerHTML = "✅ " + result;
  document.getElementById("steps").innerHTML = steps;

  recordUsage("trigonometry");
}

// OCR using Tesseract.js
async function readImageOCR(file){
  const worker = Tesseract.createWorker();
  await worker.load();
  await worker.loadLanguage("eng");
  await worker.initialize("eng");
  const {data:{text}} = await worker.recognize(file);
  await worker.terminate();
  return text.replace(/\s+/g,"");
}