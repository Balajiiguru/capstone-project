// ===========================
// Form Switching Logic
// ===========================

var typeRadios = document.querySelectorAll('input[name="insuranceType"]');

typeRadios.forEach(function (radio) {
  radio.addEventListener('change', function () {
    // Hide all field sections
    document.getElementById('auto-fields').classList.add('hidden');
    document.getElementById('home-fields').classList.add('hidden');
    document.getElementById('life-fields').classList.add('hidden');

    // Hide the type error
    document.getElementById('type-error').classList.add('hidden');

    // Clear any previous validation errors
    clearAllErrors();

    // Show the selected section
    var selected = this.value + '-fields';
    document.getElementById(selected).classList.remove('hidden');
  });
});

// ===========================
// Validation Helpers
// ===========================

function validateZipCode(zip) {
  return /^\d{5}$/.test(zip);
}

function showError(inputElement, message) {
  inputElement.classList.add('is-invalid');
  var feedback = inputElement.nextElementSibling;
  if (feedback && feedback.classList.contains('invalid-feedback')) {
    feedback.textContent = message;
  }
}

function clearErrors(form) {
  var invalids = form.querySelectorAll('.is-invalid');
  invalids.forEach(function (el) {
    el.classList.remove('is-invalid');
  });
}

function clearAllErrors() {
  var allInvalid = document.querySelectorAll('.is-invalid');
  allInvalid.forEach(function (el) {
    el.classList.remove('is-invalid');
  });
  ['auto-coverage-error', 'home-coverage-error', 'life-coverage-error', 'life-smoker-error'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.classList.add('hidden');
  });
}

// ===========================
// Form Validation
// ===========================

function getSelectedType() {
  var radio = document.querySelector('input[name="insuranceType"]:checked');
  return radio ? radio.value : null;
}

function validateAutoForm() {
  var valid = true;

  var name = document.getElementById('auto-name');
  if (!name.value.trim() || name.value.trim().length < 2) {
    showError(name, 'Please enter your full name (at least 2 characters).');
    valid = false;
  }

  var age = document.getElementById('auto-age');
  var ageVal = parseInt(age.value, 10);
  if (!age.value || isNaN(ageVal) || ageVal < 16 || ageVal > 100) {
    showError(age, 'Age must be between 16 and 100.');
    valid = false;
  }

  var zip = document.getElementById('auto-zip');
  if (!validateZipCode(zip.value.trim())) {
    showError(zip, 'Enter a valid 5-digit ZIP code.');
    valid = false;
  }

  var year = document.getElementById('auto-year');
  var yearVal = parseInt(year.value, 10);
  if (!year.value || isNaN(yearVal) || yearVal < 1900 || yearVal > 2025) {
    showError(year, 'Enter a valid vehicle year (1900–2025).');
    valid = false;
  }

  var make = document.getElementById('auto-make');
  if (!make.value) {
    showError(make, 'Please select a vehicle make.');
    valid = false;
  }

  var model = document.getElementById('auto-model');
  if (!model.value.trim()) {
    showError(model, 'Please enter your vehicle model.');
    valid = false;
  }

  var mileage = document.getElementById('auto-mileage');
  if (!mileage.value) {
    showError(mileage, 'Please select your annual mileage range.');
    valid = false;
  }

  var driving = document.getElementById('auto-driving');
  if (!driving.value) {
    showError(driving, 'Please select your driving record.');
    valid = false;
  }

  var coverage = document.querySelector('input[name="autoCoverage"]:checked');
  if (!coverage) {
    document.getElementById('auto-coverage-error').classList.remove('hidden');
    valid = false;
  } else {
    document.getElementById('auto-coverage-error').classList.add('hidden');
  }

  return valid;
}

function validateHomeForm() {
  var valid = true;

  var name = document.getElementById('home-name');
  if (!name.value.trim() || name.value.trim().length < 2) {
    showError(name, 'Please enter your full name (at least 2 characters).');
    valid = false;
  }

  var age = document.getElementById('home-age');
  var ageVal = parseInt(age.value, 10);
  if (!age.value || isNaN(ageVal) || ageVal < 18 || ageVal > 100) {
    showError(age, 'Age must be between 18 and 100.');
    valid = false;
  }

  var zip = document.getElementById('home-zip');
  if (!validateZipCode(zip.value.trim())) {
    showError(zip, 'Enter a valid 5-digit ZIP code.');
    valid = false;
  }

  var homeVal = document.getElementById('home-value');
  var homeValNum = parseFloat(homeVal.value);
  if (!homeVal.value || isNaN(homeValNum) || homeValNum < 50000) {
    showError(homeVal, 'Home value must be at least $50,000.');
    valid = false;
  }

  var yearBuilt = document.getElementById('home-year');
  var yearBuiltVal = parseInt(yearBuilt.value, 10);
  if (!yearBuilt.value || isNaN(yearBuiltVal) || yearBuiltVal < 1800 || yearBuiltVal > 2025) {
    showError(yearBuilt, 'Enter a valid year (1800–2025).');
    valid = false;
  }

  var sqft = document.getElementById('home-sqft');
  var sqftVal = parseInt(sqft.value, 10);
  if (!sqft.value || isNaN(sqftVal) || sqftVal < 100 || sqftVal > 50000) {
    showError(sqft, 'Square footage must be between 100 and 50,000.');
    valid = false;
  }

  var construction = document.getElementById('home-construction');
  if (!construction.value) {
    showError(construction, 'Please select a construction type.');
    valid = false;
  }

  var coverage = document.querySelector('input[name="homeCoverage"]:checked');
  if (!coverage) {
    document.getElementById('home-coverage-error').classList.remove('hidden');
    valid = false;
  } else {
    document.getElementById('home-coverage-error').classList.add('hidden');
  }

  return valid;
}

function validateLifeForm() {
  var valid = true;

  var name = document.getElementById('life-name');
  if (!name.value.trim() || name.value.trim().length < 2) {
    showError(name, 'Please enter your full name (at least 2 characters).');
    valid = false;
  }

  var age = document.getElementById('life-age');
  var ageVal = parseInt(age.value, 10);
  if (!age.value || isNaN(ageVal) || ageVal < 18 || ageVal > 85) {
    showError(age, 'Age must be between 18 and 85.');
    valid = false;
  }

  var zip = document.getElementById('life-zip');
  if (!validateZipCode(zip.value.trim())) {
    showError(zip, 'Enter a valid 5-digit ZIP code.');
    valid = false;
  }

  var gender = document.getElementById('life-gender');
  if (!gender.value) {
    showError(gender, 'Please select a gender.');
    valid = false;
  }

  var smoker = document.querySelector('input[name="lifeSmoker"]:checked');
  if (!smoker) {
    document.getElementById('life-smoker-error').classList.remove('hidden');
    valid = false;
  } else {
    document.getElementById('life-smoker-error').classList.add('hidden');
  }

  var coverageAmount = document.getElementById('life-coverage-amount');
  if (!coverageAmount.value) {
    showError(coverageAmount, 'Please select a coverage amount.');
    valid = false;
  }

  var exercise = document.getElementById('life-exercise');
  if (!exercise.value) {
    showError(exercise, 'Please select your exercise frequency.');
    valid = false;
  }

  var coverage = document.querySelector('input[name="lifeCoverage"]:checked');
  if (!coverage) {
    document.getElementById('life-coverage-error').classList.remove('hidden');
    valid = false;
  } else {
    document.getElementById('life-coverage-error').classList.add('hidden');
  }

  return valid;
}

// ===========================
// Quote Calculation
// ===========================

function calculateAutoQuote() {
  var age = parseInt(document.getElementById('auto-age').value, 10);
  var vehicleYear = parseInt(document.getElementById('auto-year').value, 10);
  var mileage = document.getElementById('auto-mileage').value;
  var driving = document.getElementById('auto-driving').value;
  var coverage = document.querySelector('input[name="autoCoverage"]:checked').value;
  var name = document.getElementById('auto-name').value.trim();
  var make = document.getElementById('auto-make').value;
  var model = document.getElementById('auto-model').value.trim();

  var baseRate = 80;

  // Age factor
  var ageFactor = 1.0;
  var ageLabel = '';
  if (age < 25) { ageFactor = 1.5; ageLabel = 'Young driver surcharge'; }
  else if (age <= 65) { ageFactor = 1.0; ageLabel = 'Standard'; }
  else { ageFactor = 1.2; ageLabel = 'Senior driver adjustment'; }

  // Vehicle age factor (years old)
  var currentYear = new Date().getFullYear();
  var vehicleAge = currentYear - vehicleYear;
  var vehicleAgeFactor = 1.0;
  var vehicleAgeLabel = '';
  if (vehicleAge < 3) { vehicleAgeFactor = 1.3; vehicleAgeLabel = 'New vehicle surcharge'; }
  else if (vehicleAge <= 10) { vehicleAgeFactor = 1.0; vehicleAgeLabel = 'Standard'; }
  else { vehicleAgeFactor = 0.8; vehicleAgeLabel = 'Older vehicle discount'; }

  // Mileage factor
  var mileageFactor = 1.0;
  var mileageLabel = '';
  var mileageLabels = {
    'under5k': { factor: 0.9, label: 'Low mileage discount' },
    '5to10k': { factor: 1.0, label: 'Standard' },
    '10to15k': { factor: 1.1, label: 'Moderate mileage' },
    '15to20k': { factor: 1.2, label: 'High mileage surcharge' },
    'over20k': { factor: 1.4, label: 'Very high mileage surcharge' }
  };
  if (mileageLabels[mileage]) {
    mileageFactor = mileageLabels[mileage].factor;
    mileageLabel = mileageLabels[mileage].label;
  }

  // Driving record factor
  var drivingFactor = 1.0;
  var drivingLabel = '';
  var drivingMap = {
    'clean': { factor: 1.0, label: 'Clean record' },
    '1ticket': { factor: 1.2, label: '1 ticket surcharge' },
    '2tickets': { factor: 1.5, label: '2+ tickets surcharge' },
    'accident': { factor: 1.8, label: 'Recent accident surcharge' }
  };
  if (drivingMap[driving]) {
    drivingFactor = drivingMap[driving].factor;
    drivingLabel = drivingMap[driving].label;
  }

  // Coverage factor
  var coverageFactor = 1.0;
  var coverageLabel = '';
  var coverageMap = {
    'basic': { factor: 0.8, label: 'Basic coverage discount' },
    'standard': { factor: 1.0, label: 'Standard coverage' },
    'premium': { factor: 1.3, label: 'Premium coverage' }
  };
  if (coverageMap[coverage]) {
    coverageFactor = coverageMap[coverage].factor;
    coverageLabel = coverageMap[coverage].label;
  }

  var monthly = baseRate * ageFactor * vehicleAgeFactor * mileageFactor * drivingFactor * coverageFactor;

  var breakdown = [
    { factor: 'Base Rate', userValue: '$80/month', impact: 'Base' },
    { factor: 'Age', userValue: age + ' years', impact: 'x' + ageFactor.toFixed(2) + ' — ' + ageLabel },
    { factor: 'Vehicle', userValue: vehicleYear + ' ' + make + ' ' + model + ' (' + vehicleAge + ' yrs old)', impact: 'x' + vehicleAgeFactor.toFixed(2) + ' — ' + vehicleAgeLabel },
    { factor: 'Annual Mileage', userValue: mileage.replace('under5k', '<5,000').replace('5to10k', '5,000–10,000').replace('10to15k', '10,000–15,000').replace('15to20k', '15,000–20,000').replace('over20k', '>20,000') + ' miles', impact: 'x' + mileageFactor.toFixed(2) + ' — ' + mileageLabel },
    { factor: 'Driving Record', userValue: driving.replace('clean', 'Clean').replace('1ticket', '1 Ticket').replace('2tickets', '2+ Tickets').replace('accident', 'Accident'), impact: 'x' + drivingFactor.toFixed(2) + ' — ' + drivingLabel },
    { factor: 'Coverage Level', userValue: coverage.charAt(0).toUpperCase() + coverage.slice(1), impact: 'x' + coverageFactor.toFixed(2) + ' — ' + coverageLabel }
  ];

  return {
    name: name,
    type: 'Auto Insurance',
    coverageLevel: coverage.charAt(0).toUpperCase() + coverage.slice(1),
    monthly: monthly,
    breakdown: breakdown
  };
}

function calculateHomeQuote() {
  var name = document.getElementById('home-name').value.trim();
  var homeValue = parseFloat(document.getElementById('home-value').value);
  var yearBuilt = parseInt(document.getElementById('home-year').value, 10);
  var sqft = parseInt(document.getElementById('home-sqft').value, 10);
  var construction = document.getElementById('home-construction').value;
  var hasSecurity = document.getElementById('home-security').checked;
  var hasSprinklers = document.getElementById('home-sprinklers').checked;
  var coverage = document.querySelector('input[name="homeCoverage"]:checked').value;

  // Base rate: home value / 1000 / 12
  var baseRate = homeValue / 1000 / 12;

  // Year built factor
  var yearBuiltFactor = 1.0;
  var yearBuiltLabel = '';
  if (yearBuilt < 1970) { yearBuiltFactor = 1.5; yearBuiltLabel = 'Older home surcharge'; }
  else if (yearBuilt <= 2000) { yearBuiltFactor = 1.2; yearBuiltLabel = 'Mid-era home adjustment'; }
  else { yearBuiltFactor = 1.0; yearBuiltLabel = 'Modern home — standard'; }

  // Construction type factor
  var constructionFactor = 1.0;
  var constructionLabel = '';
  var constructionMap = {
    'wood': { factor: 1.5, label: 'Wood frame surcharge (higher fire risk)' },
    'brick': { factor: 1.2, label: 'Brick adjustment' },
    'concrete': { factor: 1.0, label: 'Concrete — standard' },
    'steel': { factor: 0.9, label: 'Steel frame discount' }
  };
  if (constructionMap[construction]) {
    constructionFactor = constructionMap[construction].factor;
    constructionLabel = constructionMap[construction].label;
  }

  // Size factor: per square foot
  var sizeFactor = sqft * 0.005;

  // Security discount
  var securityFactor = hasSecurity ? 0.95 : 1.0;

  // Sprinkler discount
  var sprinklerFactor = hasSprinklers ? 0.95 : 1.0;

  // Coverage factor
  var coverageFactor = 1.0;
  var coverageLabel = '';
  var coverageMap = {
    'basic': { factor: 0.8, label: 'Basic coverage discount' },
    'standard': { factor: 1.0, label: 'Standard coverage' },
    'premium': { factor: 1.3, label: 'Premium coverage' }
  };
  if (coverageMap[coverage]) {
    coverageFactor = coverageMap[coverage].factor;
    coverageLabel = coverageMap[coverage].label;
  }

  var monthly = (baseRate * yearBuiltFactor * constructionFactor + sizeFactor) * securityFactor * sprinklerFactor * coverageFactor;

  var breakdown = [
    { factor: 'Base Rate', userValue: '$' + homeValue.toLocaleString() + ' home value', impact: '$' + baseRate.toFixed(2) + '/month' },
    { factor: 'Year Built', userValue: yearBuilt, impact: 'x' + yearBuiltFactor.toFixed(2) + ' — ' + yearBuiltLabel },
    { factor: 'Construction Type', userValue: construction.charAt(0).toUpperCase() + construction.slice(1), impact: 'x' + constructionFactor.toFixed(2) + ' — ' + constructionLabel },
    { factor: 'Square Footage', userValue: sqft.toLocaleString() + ' sq ft', impact: '+$' + sizeFactor.toFixed(2) + '/month ($0.005/sq ft)' },
    { factor: 'Security System', userValue: hasSecurity ? 'Yes' : 'No', impact: hasSecurity ? 'x0.95 — 5% discount' : 'x1.00 — No discount' },
    { factor: 'Fire Sprinklers', userValue: hasSprinklers ? 'Yes' : 'No', impact: hasSprinklers ? 'x0.95 — 5% discount' : 'x1.00 — No discount' },
    { factor: 'Coverage Level', userValue: coverage.charAt(0).toUpperCase() + coverage.slice(1), impact: 'x' + coverageFactor.toFixed(2) + ' — ' + coverageLabel }
  ];

  return {
    name: name,
    type: 'Home Insurance',
    coverageLevel: coverage.charAt(0).toUpperCase() + coverage.slice(1),
    monthly: monthly,
    breakdown: breakdown
  };
}

function calculateLifeQuote() {
  var name = document.getElementById('life-name').value.trim();
  var age = parseInt(document.getElementById('life-age').value, 10);
  var gender = document.getElementById('life-gender').value;
  var smoker = document.querySelector('input[name="lifeSmoker"]:checked').value;
  var coverageAmount = parseInt(document.getElementById('life-coverage-amount').value, 10);
  var exercise = document.getElementById('life-exercise').value;
  var hasPreexisting = document.getElementById('life-preexisting').checked;
  var coverage = document.querySelector('input[name="lifeCoverage"]:checked').value;

  // Base rate: coverage amount / 100,000 * 5
  var baseRate = (coverageAmount / 100000) * 5;

  // Age factor
  var ageFactor = 1.0;
  var ageLabel = '';
  if (age <= 30) { ageFactor = 1.0; ageLabel = 'Young adult — standard'; }
  else if (age <= 45) { ageFactor = 1.5; ageLabel = 'Middle-age adjustment'; }
  else if (age <= 60) { ageFactor = 2.0; ageLabel = 'Senior adult surcharge'; }
  else { ageFactor = 3.0; ageLabel = 'High age risk surcharge'; }

  // Smoker factor
  var smokerFactor = smoker === 'yes' ? 1.8 : 1.0;
  var smokerLabel = smoker === 'yes' ? 'Smoker surcharge' : 'Non-smoker — standard';

  // Exercise factor
  var exerciseFactor = 1.0;
  var exerciseLabel = '';
  var exerciseMap = {
    'rarely': { factor: 1.2, label: 'Sedentary lifestyle surcharge' },
    '1to2': { factor: 1.0, label: 'Standard' },
    '3to4': { factor: 0.9, label: 'Active lifestyle discount' },
    '5plus': { factor: 0.85, label: 'Very active lifestyle discount' }
  };
  if (exerciseMap[exercise]) {
    exerciseFactor = exerciseMap[exercise].factor;
    exerciseLabel = exerciseMap[exercise].label;
  }

  // Pre-existing conditions factor
  var preexistingFactor = hasPreexisting ? 1.6 : 1.0;
  var preexistingLabel = hasPreexisting ? 'Pre-existing conditions surcharge' : 'No pre-existing conditions — standard';

  // Gender factor
  var genderFactor = 1.0;
  var genderLabel = '';
  var genderMap = {
    'male': { factor: 1.1, label: 'Male statistical adjustment' },
    'female': { factor: 1.0, label: 'Standard' },
    'nonbinary': { factor: 1.0, label: 'Standard' }
  };
  if (genderMap[gender]) {
    genderFactor = genderMap[gender].factor;
    genderLabel = genderMap[gender].label;
  }

  // Coverage factor
  var coverageFactor = 1.0;
  var coverageLabel = '';
  var coverageMap = {
    'basic': { factor: 0.8, label: 'Basic coverage discount' },
    'standard': { factor: 1.0, label: 'Standard coverage' },
    'premium': { factor: 1.3, label: 'Premium coverage' }
  };
  if (coverageMap[coverage]) {
    coverageFactor = coverageMap[coverage].factor;
    coverageLabel = coverageMap[coverage].label;
  }

  var monthly = baseRate * ageFactor * smokerFactor * exerciseFactor * preexistingFactor * genderFactor * coverageFactor;

  var coverageAmountDisplay = '$' + coverageAmount.toLocaleString();
  var genderDisplay = gender === 'nonbinary' ? 'Non-binary' : gender.charAt(0).toUpperCase() + gender.slice(1);

  var breakdown = [
    { factor: 'Base Rate', userValue: coverageAmountDisplay + ' coverage', impact: '$' + baseRate.toFixed(2) + '/month' },
    { factor: 'Age', userValue: age + ' years', impact: 'x' + ageFactor.toFixed(2) + ' — ' + ageLabel },
    { factor: 'Gender', userValue: genderDisplay, impact: 'x' + genderFactor.toFixed(2) + ' — ' + genderLabel },
    { factor: 'Smoker', userValue: smoker === 'yes' ? 'Yes' : 'No', impact: 'x' + smokerFactor.toFixed(2) + ' — ' + smokerLabel },
    { factor: 'Exercise Frequency', userValue: exercise.replace('rarely', 'Rarely').replace('1to2', '1–2/week').replace('3to4', '3–4/week').replace('5plus', '5+/week'), impact: 'x' + exerciseFactor.toFixed(2) + ' — ' + exerciseLabel },
    { factor: 'Pre-existing Conditions', userValue: hasPreexisting ? 'Yes' : 'No', impact: 'x' + preexistingFactor.toFixed(2) + ' — ' + preexistingLabel },
    { factor: 'Coverage Level', userValue: coverage.charAt(0).toUpperCase() + coverage.slice(1), impact: 'x' + coverageFactor.toFixed(2) + ' — ' + coverageLabel }
  ];

  return {
    name: name,
    type: 'Life Insurance',
    coverageLevel: coverage.charAt(0).toUpperCase() + coverage.slice(1),
    monthly: monthly,
    breakdown: breakdown
  };
}

// ===========================
// Display Results
// ===========================

function addBreakdownRow(tbody, factor, userValue, impact) {
  var row = document.createElement('tr');
  var tdFactor = document.createElement('td');
  var tdUser = document.createElement('td');
  var tdImpact = document.createElement('td');

  // Use textContent to safely insert user values (prevents XSS)
  tdFactor.textContent = factor;
  tdUser.textContent = userValue;
  tdImpact.textContent = impact;

  row.appendChild(tdFactor);
  row.appendChild(tdUser);
  row.appendChild(tdImpact);
  tbody.appendChild(row);
}

function displayResults(quoteData) {
  // Set summary card values using textContent (safe DOM)
  document.getElementById('result-name').textContent = quoteData.name;
  document.getElementById('result-type').textContent = quoteData.type;
  document.getElementById('result-coverage').textContent = quoteData.coverageLevel;

  var monthly = quoteData.monthly;
  var annual = monthly * 12;

  document.getElementById('result-monthly').textContent = '$' + monthly.toFixed(2) + '/mo';
  document.getElementById('result-annual').textContent = '$' + annual.toFixed(2) + '/yr';

  // Build breakdown table
  var tbody = document.getElementById('breakdown-tbody');
  tbody.innerHTML = '';
  quoteData.breakdown.forEach(function (row) {
    addBreakdownRow(tbody, row.factor, String(row.userValue), row.impact);
  });

  // Show results section
  var resultsSection = document.getElementById('results-section');
  resultsSection.classList.remove('hidden');
  resultsSection.scrollIntoView({ behavior: 'smooth' });
}

// ===========================
// Form Submit Handler
// ===========================

document.getElementById('quote-form').addEventListener('submit', function (e) {
  e.preventDefault();

  clearAllErrors();

  var type = getSelectedType();

  if (!type) {
    document.getElementById('type-error').classList.remove('hidden');
    return;
  }

  var isValid = false;
  var quoteData = null;

  if (type === 'auto') {
    isValid = validateAutoForm();
    if (isValid) quoteData = calculateAutoQuote();
  } else if (type === 'home') {
    isValid = validateHomeForm();
    if (isValid) quoteData = calculateHomeQuote();
  } else if (type === 'life') {
    isValid = validateLifeForm();
    if (isValid) quoteData = calculateLifeQuote();
  }

  if (isValid && quoteData) {
    displayResults(quoteData);
  }
});

// ===========================
// Reset Button
// ===========================

document.getElementById('reset-btn').addEventListener('click', function () {
  // Reset the form
  document.getElementById('quote-form').reset();

  // Hide all field sections and results
  document.getElementById('auto-fields').classList.add('hidden');
  document.getElementById('home-fields').classList.add('hidden');
  document.getElementById('life-fields').classList.add('hidden');
  document.getElementById('results-section').classList.add('hidden');

  clearAllErrors();

  // Scroll back to top of form
  document.getElementById('quote-form').scrollIntoView({ behavior: 'smooth' });
});
