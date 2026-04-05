// Advanced Calculus Solver: Derivatives
async function solveCalculus() {
  const user = getUser();
  if (!user) { alert("Please login first!"); window.location.href="login.html"; return; }
  if (!canUseTool("calculus")) return;

  let input = document.getElementById("calcInput").value.trim();
  const imageFile = document.getElementById("calcImage").files[0];

  if (imageFile) input = await readImageOCR(imageFile);
  if (!input) return alert("Please type or upload a problem!");

  try {
    input = input.replace(/\s+/g, "");

    if (!input.toLowerCase().startsWith("d/dx"))
      throw "Invalid format! Use e.g., d/dx 3x^2+2x+1";

    let expr = input.substring(4); // remove d/dx
    let terms = expr.match(/[+-]?[^+-]+/g);
    if (!terms) throw "Invalid expression";

    let stepsHTML = `<p><b>Expression:</b> ${expr}</p>`;
    let resultTerms = [];

    terms.forEach((term, index) => {
      let original = term;
      let match = term.match(/^([+-]?\d*)x\^?(\d*)$/i);

      if (match) {
        let a = match[1]; let n = match[2];
        a = (a === "" || a === "+") ? 1 : (a === "-" ? -1 : parseInt(a));
        n = n === "" ? 1 : parseInt(n);

        let newCoef = a * n;
        let newPower = n - 1;
        let derived = (newPower === 0) ? `${newCoef}` : (newPower === 1 ? `${newCoef}x` : `${newCoef}x^${newPower}`);
        resultTerms.push(derived);
        stepsHTML += `<p>Step ${index+1}: d/dx(${original}) = ${derived}</p>`;
      } 
      else if (!isNaN(term)) {
        resultTerms.push("0");
        stepsHTML += `<p>Step ${index+1}: d/dx(${term}) = 0</p>`;
      }
      else throw `Unsupported term: ${term}`;
    });

    let finalResult = resultTerms.join(" + ").replace(/\+\s-\s/g, "- ");
    document.getElementById("result").innerText = `✅ Derivative: ${finalResult}`;
    document.getElementById("steps").innerHTML = `<p><b>Rule Used:</b> Power Rule → d/dx(axⁿ) = a·n·xⁿ⁻¹</p>${stepsHTML}<p><b>Final Answer:</b> ${finalResult}</p>`;

    recordUsage("calculus");

  } catch(err) {
    document.getElementById("result").innerText = "❌ " + err;
    document.getElementById("steps").innerHTML = "";
  }
}

// OCR for calculus problems
async function readImageOCR(file){
  const worker = Tesseract.createWorker();
  await worker.load();
  await worker.loadLanguage("eng");
  await worker.initialize("eng");
  const {data:{text}} = await worker.recognize(file);
  await worker.terminate();
  return text.replace(/\s+/g,"").replace(/;/g,""); // normalize
}