function checkBmi() {
  const name = document.getElementById("name").value;
  const weight = Number(document.getElementById("weight").value);
  const height = Number(document.getElementById("height").value);

  let heightSquared = height * height;
  let bmi = weight / heightSquared;

  let underWeight = bmi < 18.5;
  let normalWeight = bmi > 18.5 && bmi < 25;
  let overWeight = bmi >= 25;

  let highRisk = (bmi >= 25 && bmi < 30) || weight > 90;

  console.log("HELLO:", name);
  console.log(" YOUR BMI IS:", bmi.toFixed(2));
  console.log("Underweight:", underWeight);
  console.log("Normal Weight:", normalWeight);
  console.log("Overweight:", overWeight);
  console.log("High Risk Alert:", highRisk);
}
