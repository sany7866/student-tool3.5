function showFields() {
  const shape = document.getElementById("shape").value;
  const inputs = document.getElementById("inputs");
  inputs.innerHTML = "";

  switch(shape) {
    case "square":
      inputs.innerHTML = `<input type="number" id="side" placeholder="Side length">`;
      break;
    case "rectangle":
      inputs.innerHTML = `
        <input type="number" id="length" placeholder="Length">
        <input type="number" id="width" placeholder="Width">
      `;
      break;
    case "circle":
      inputs.innerHTML = `<input type="number" id="radius" placeholder="Radius">`;
      break;
    case "triangle":
      inputs.innerHTML = `
        <input type="number" id="base" placeholder="Base">
        <input type="number" id="height" placeholder="Height">
      `;
      break;
  }
}

async function calculateGeometry() {
  const user = getUser();
  if(!user){ 
    alert("Please login first!");
    window.location.href = "login.html"; 
    return; 
  }

  if(!canUseTool("geometry")) return; // usage limit check

  const shape = document.getElementById("shape").value;
  if(!shape) return alert("Select a shape!");

  let geoText = "";
  const file = document.getElementById("geoImage").files[0];
  if(file) geoText = await readImageOCR(file);

  let area = 0, perimeter = 0;
  let steps = "";

  switch(shape){
    case "square":
      const side = geoText || parseFloat(document.getElementById("side").value);
      area = side*side;
      perimeter = 4*side;
      steps = `
        <p>Step 1: Identify side = ${side}</p>
        <p>Step 2: Area = side² = ${area}</p>
        <p>Step 3: Perimeter = 4*side = ${perimeter}</p>
      `;
      break;

    case "rectangle":
      const length = geoText || parseFloat(document.getElementById("length").value);
      const width = parseFloat(document.getElementById("width").value);
      area = length*width;
      perimeter = 2*(length+width);
      steps = `
        <p>Step 1: Identify length=${length}, width=${width}</p>
        <p>Step 2: Area = length*width = ${area}</p>
        <p>Step 3: Perimeter = 2*(length+width) = ${perimeter}</p>
      `;
      break;

    case "circle":
      const radius = geoText || parseFloat(document.getElementById("radius").value);
      area = Math.PI*radius*radius;
      perimeter = 2*Math.PI*radius;
      steps = `
        <p>Step 1: Identify radius = ${radius}</p>
        <p>Step 2: Area = π*r² = ${area.toFixed(2)}</p>
        <p>Step 3: Circumference = 2*π*r = ${perimeter.toFixed(2)}</p>
      `;
      break;

    case "triangle":
      const base = geoText || parseFloat(document.getElementById("base").value);
      const height = parseFloat(document.getElementById("height").value);
      area = 0.5*base*height;
      perimeter = "N/A";
      steps = `
        <p>Step 1: Identify base=${base}, height=${height}</p>
        <p>Step 2: Area = 0.5*base*height = ${area}</p>
        <p>Step 3: Perimeter = N/A</p>
      `;
      break;
  }

  document.getElementById("geoResult").innerHTML = `✅ Area = ${area}, Perimeter = ${perimeter}`;
  document.getElementById("geoSteps").innerHTML = steps;

  recordUsage("geometry");
}

// OCR function
async function readImageOCR(file) {
  const worker = Tesseract.createWorker({
    logger: m => console.log(m)
  });
  await worker.load();
  await worker.loadLanguage("eng");
  await worker.initialize("eng");
  const { data: { text } } = await worker.recognize(file);
  await worker.terminate();
  return text.replace(/\s+/g,"");
}