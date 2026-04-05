async function solveAlgebraAdvanced() {
  const user = getUser();
  if(!user){ alert("Please login first!"); window.location.href="login.html"; return; }
  if(!canUseTool("algebra-advanced")) return;

  let input = document.getElementById("equation").value.trim();
  const imageFile = document.getElementById("imageUpload").files[0];

  if(imageFile) input = await readImageOCR(imageFile);
  if(!input) return alert("Enter equation or upload image!");

  let result = "";
  let steps = "";

  // Quadratic equation
  const quadMatch = input.match(/([+-]?\d*)x\^2\s*([+-]\s*\d*)x\s*([+-]\s*\d+)?\s*=\s*0/);
  if(quadMatch){
    const a = parseInt(quadMatch[1] || 1);
    const b = parseInt((quadMatch[2] || "0").replace(/\s+/g,""));
    const c = parseInt((quadMatch[3] || "0").replace(/\s+/g,""));
    const D = b*b - 4*a*c;
    if(D < 0){
      result = "No real roots";
      steps = `<p>Quadratic: ${input}</p><p>Discriminant = ${D} → No real roots</p>`;
    } else {
      const x1 = ((-b + Math.sqrt(D)) / (2*a)).toFixed(2);
      const x2 = ((-b - Math.sqrt(D)) / (2*a)).toFixed(2);
      result = `Roots: x₁=${x1}, x₂=${x2}`;
      steps = `
        <p>Quadratic: ${input}</p>
        <p>Discriminant D = b² - 4ac = ${D}</p>
        <p>Roots: x = (-b ± √D)/(2a)</p>
        <p>x₁ = ${x1}, x₂ = ${x2}</p>
      `;
    }
  }
  // Linear system solver
  else if(input.includes(",")){
    try {
      const lines = input.split(",");
      const [a1,b1,c1] = parseLinearEq(lines[0]);
      const [a2,b2,c2] = parseLinearEq(lines[1]);
      const det = a1*b2 - a2*b1;
      if(det===0){ result="No unique solution"; steps=`Determinant=0 → No unique solution`; }
      else{
        const x = ((c1*b2 - c2*b1)/det).toFixed(2);
        const y = ((a1*c2 - a2*c1)/det).toFixed(2);
        result = `x=${x}, y=${y}`;
        steps = `
          <p>Linear system: ${input}</p>
          <p>Step 1: Compute determinant det=a1*b2 - a2*b1 = ${det}</p>
          <p>Step 2: x=(c1*b2 - c2*b1)/det = ${x}</p>
          <p>Step 3: y=(a1*c2 - a2*c1)/det = ${y}</p>
        `;
      }
    } catch(e){ result="Invalid format! Use ax+by=c"; steps=""; }
  }
  else { result="Invalid format!"; steps=""; }

  document.getElementById("result").innerHTML = `✅ ${result}`;
  document.getElementById("steps").innerHTML = steps;
  recordUsage("algebra-advanced");
}

// Parse simple linear eq: ax + by = c
function parseLinearEq(eq){
  const match = eq.match(/([+-]?\d*)x\s*([+-]\s*\d*)y\s*=\s*([+-]?\d+)/);
  if(!match) throw "Invalid eq";
  const a=parseInt(match[1]||1);
  const b=parseInt((match[2]||"0").replace(/\s+/g,""));
  const c=parseInt(match[3]);
  return [a,b,c];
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