function calculateBMI() {
  const weight = parseFloat(document.getElementById("weight").value);
  const height = parseFloat(document.getElementById("height").value) / 100;
  const result = document.getElementById("result");

  if (!weight || !height) {
    result.textContent = "⚠️ Please enter both weight and height!";
    result.style.color = "red";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);
  let category = "";

  if (bmi < 18.5) category = "Underweight 😕";
  else if (bmi < 24.9) category = "Normal weight ✅";
  else if (bmi < 29.9) category = "Overweight ⚠️";
  else category = "Obese 🚫";

  result.textContent = `Your BMI is ${bmi} — ${category}`;
  result.style.color = "#333";

  showTips(category);
}

function showTips(category) {
  const tipsList = document.getElementById("tipsList");
  tipsList.innerHTML = "";

  const tips = {
    "Underweight 😕": [
      "Eat more protein-rich foods.",
      "Increase calorie intake with healthy snacks.",
      "Do strength training 3–4 times a week."
    ],
    "Normal weight ✅": [
      "Maintain your diet and regular exercise.",
      "Drink enough water daily.",
      "Get 7–8 hours of sleep."
    ],
    "Overweight ⚠️": [
      "Add 30 minutes of cardio daily.",
      "Cut down on sugary and fried foods.",
      "Increase vegetable and fiber intake."
    ],
    "Obese 🚫": [
      "Consult a nutritionist or trainer.",
      "Avoid processed foods completely.",
      "Start low-intensity workouts, gradually increase."
    ]
  };

  (tips[category] || []).forEach(tip => {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });
}
