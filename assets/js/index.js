const btn_metric = document.querySelector('.btn_metric');
const btn_imperial = document.querySelector('.btn_imperial');
const calculator_input_metric = document.querySelector('.calculator_inputs_metric');
const calculator_input_imperial = document.querySelector('.calculator_input_imperial');

btn_metric.addEventListener('click', () => {
    clearInputs();
    clearInputsImperial();
    calculator_input_metric.style.display = 'flex';
    calculator_input_imperial.style.display = 'none';
});

btn_imperial.addEventListener('click', () => {
    clearInputs();
    clearInputsImperial();
    calculator_input_metric.style.display = 'none';
    calculator_input_imperial.style.display = 'flex';
});


// Calculos y codigo de la calculadora metrica
const result = document.querySelector('.bmi_value');
const value_height = document.querySelector('.input_height_metric');
const value_weight = document.querySelector('.input_weight_metric');

function calculateBMI() {
    const heightCm = parseFloat(value_height.value);
    const weight = parseFloat(value_weight.value);

    if (value_height.value === '' || value_weight.value === '') {
        result.textContent = '';
        return;
    }

    const heightM = heightCm / 100;
    const bmi = weight / (heightM * heightM);

    // console.log('IMC:', bmi);
    result.textContent = bmi.toFixed(2);
}

value_height.addEventListener('input', calculateBMI);
value_weight.addEventListener('input', calculateBMI);

function clearInputs() {
    value_height.value = '';
    value_weight.value = '';
    result.textContent = '';
}


// Calculos y codigo de la calculadora imperial

const input_height_ft = document.querySelector('.input_height_ft');
const input_height_in = document.querySelector('.input_height_in');
const input_weight_st = document.querySelector('.input_weight_st');
const input_weight_lbs = document.querySelector('.input_weight_ibs');


function calculateBMIImperial() {
    const heightFt = parseFloat(input_height_ft.value);
    const heightIn = parseFloat(input_height_in.value);
    const weightSt = parseFloat(input_weight_st.value);
    const weightLbs = parseFloat(input_weight_lbs.value);

    if (input_height_ft.value === '' || input_height_in.value === '' || input_weight_st.value === '' || input_weight_lbs.value === '') {
        result.textContent = '';
        return;
    }

    const totalInches = (heightFt * 12) + heightIn;
    const totalLbs = (weightSt * 14) + weightLbs;
    const bmi = (totalLbs / (totalInches ** 2)) * 703;

    // console.log('IMC:', bmi);
    result.textContent = bmi.toFixed(2);
    console.log(result.textContent);
}

input_height_ft.addEventListener('input', calculateBMIImperial);
input_height_in.addEventListener('input', calculateBMIImperial);
input_weight_st.addEventListener('input', calculateBMIImperial);
input_weight_lbs.addEventListener('input', calculateBMIImperial);

function clearInputsImperial() {
    input_height_ft.value = '';
    input_height_in.value = '';
    input_weight_st.value = '';
    input_weight_lbs.value = '';
    result.textContent = '';
}