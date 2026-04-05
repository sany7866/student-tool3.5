function showPercentageFields() {
  const type = document.getElementById("type").value;
  const inputs = document.getElementById("inputs");
  inputs.innerHTML = "";

  switch(type){
    case "basic":
      inputs.innerHTML = `
        <input type="number" id="obtained" placeholder="Obtained Value">
        <input type="number" id="total" placeholder="Total Value">
      `;
      break;
    case "increase":
      inputs.innerHTML = `
        <input type="number" id="old" placeholder="Old Value">
        <input type="number" id="new" placeholder="New Value">
      `;
      break;
    case "decrease":
      inputs.innerHTML = `
        <input type="number" id="old" placeholder="Original Value">
        <input type="number" id="new" placeholder="New Value">
      `;
      break;
  }
}

function calculatePercentage() {
  const type = document.getElementById("type").value;
  const result = document.getElementById("result");
  const steps = document.getElementById("steps");

  if(type === "basic") {
    const obtained = parseFloat(document.getElementById("obtained").value);
    const total = parseFloat(document.getElementById("total").value);
    if(isNaN(obtained) || isNaN(total) || total === 0){
      result.innerHTML = "Enter valid values!";
      steps.innerHTML = "";
      return;
    }
    const percent = (obtained / total) * 100;
    result.innerHTML = `✅ Percentage: ${percent.toFixed(2)}%`;
    steps.innerHTML = `Step: (${obtained} ÷ ${total}) × 100 = ${percent.toFixed(2)}%`;
  }
  else if(type === "increase") {
    const oldVal = parseFloat(document.getElementById("old").value);
    const newVal = parseFloat(document.getElementById("new").value);
    if(isNaN(oldVal) || isNaN(newVal) || oldVal === 0){
      result.innerHTML = "Enter valid values!";
      steps.innerHTML = "";
      return;
    }
    const increase = ((newVal - oldVal) / oldVal) * 100;
    result.innerHTML = `✅ Increase: ${increase.toFixed(2)}%`;
    steps.innerHTML = `Step: ((${newVal} - ${oldVal}) ÷ ${oldVal}) × 100 = ${increase.toFixed(2)}%`;
  }
  else if(type === "decrease") {
    const oldVal = parseFloat(document.getElementById("old").value);
    const newVal = parseFloat(document.getElementById("new").value);
    if(isNaN(oldVal) || isNaN(newVal) || oldVal === 0){
      result.innerHTML = "Enter valid values!";
      steps.innerHTML = "";
      return;
    }
    const decrease = ((oldVal - newVal) / oldVal) * 100;
    result.innerHTML = `✅ Decrease: ${decrease.toFixed(2)}%`;
    steps.innerHTML = `Step: ((${oldVal} - ${newVal}) ÷ ${oldVal}) × 100 = ${decrease.toFixed(2)}%`;
  }
  else {
    result.innerHTML = "Select a calculation type";
    steps.innerHTML = "";
  }
}