const form = document.getElementById("myForm");

const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phone");
const stateInput = document.getElementById("state");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

const nameError = nameInput.nextElementSibling;
const phoneError = phoneInput.nextElementSibling;
const stateError = stateInput.nextElementSibling;
const emailError = emailInput.nextElementSibling;
const passwordError = passwordInput.nextElementSibling;
const confirmPasswordError = confirmPasswordInput.nextElementSibling;

const genderError =
document.querySelector('input[name="gender"]')
.parentElement.parentElement.nextElementSibling;

const successMsg = document.getElementById("successMsg");

function showError(input, errorElement, message){

    errorElement.innerText = message;

    if(input){
        input.classList.remove("success");
        input.classList.add("error-input");
    }

}

function showSuccess(input, errorElement){

    errorElement.innerText="";

    if(input){
        input.classList.remove("error-input");
        input.classList.add("success");
    }

}

function isValidEmail(email){

    const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return pattern.test(email);

}

nameInput.addEventListener("input",function(){

    this.value=this.value.replace(/[^a-zA-Z\s]/g,"");

});

phoneInput.addEventListener("input",function(){

    this.value=this.value.replace(/\D/g,"");

});

nameInput.addEventListener("blur",()=>{

    if(nameInput.value.trim()===""){

        showError(nameInput,nameError,"Name is required");

    }

    else{

        showSuccess(nameInput,nameError);

    }

});


emailInput.addEventListener("blur",()=>{

    const email=emailInput.value.trim();

    if(email===""){

        showError(emailInput,emailError,"Email is required");

    }

    else if(!isValidEmail(email)){

        showError(emailInput,emailError,"Invalid Email");

    }

    else{

        showSuccess(emailInput,emailError);

    }

});

passwordInput.addEventListener("input",()=>{

const password=passwordInput.value.trim();

const strongPassword=
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

if(password===""){

showError(
passwordInput,
passwordError,
"Password is required"
);

}

else if(!strongPassword.test(password)){

showError(
passwordInput,
passwordError,
"Use 8+ chars with Uppercase, Lowercase, Number & Special Character"
);

}

else{

showSuccess(passwordInput,passwordError);

}

});


confirmPasswordInput.addEventListener("input",()=>{

if(confirmPasswordInput.value===""){

showError(
confirmPasswordInput,
confirmPasswordError,
"Confirm Password is required"
);

}

else if(confirmPasswordInput.value!==passwordInput.value){

showError(
confirmPasswordInput,
confirmPasswordError,
"Passwords do not match"
);

}

else{

showSuccess(
confirmPasswordInput,
confirmPasswordError
);

}

});

form.addEventListener("submit",function(e){

e.preventDefault();

let isValid=true;

const name=nameInput.value.trim();
const phone=phoneInput.value.trim();
const state=stateInput.value;
const email=emailInput.value.trim();
const password=passwordInput.value.trim();
const confirmPassword=confirmPasswordInput.value.trim();

const gender=document.querySelector(
'input[name="gender"]:checked'
);

if(name===""){

showError(nameInput,nameError,"Name is required");

isValid=false;

}
else{

showSuccess(nameInput,nameError);

}

if(!/^\d{10}$/.test(phone)){

showError(
phoneInput,
phoneError,
"Enter valid 10-digit phone number"
);

isValid=false;

}

else{

showSuccess(phoneInput,phoneError);

}

if(!gender){

genderError.innerText="Select Gender";

isValid=false;

}

else{

genderError.innerText="";

}

if(state===""){

stateError.innerText="Select State";

isValid=false;

}

else{

stateError.innerText="";

}

if(email===""){

showError(emailInput,emailError,"Email is required");

isValid=false;

}

else if(!isValidEmail(email)){

showError(emailInput,emailError,"Invalid Email");

isValid=false;

}

else{

showSuccess(emailInput,emailError);

}

const strongPassword=
/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

if(!strongPassword.test(password)){

showError(
passwordInput,
passwordError,
"Strong password required"
);

isValid=false;

}

else{

showSuccess(passwordInput,passwordError);

}

if(confirmPassword===""){

showError(
confirmPasswordInput,
confirmPasswordError,
"Confirm Password is required"
);

isValid=false;

}

else if(password!==confirmPassword){

showError(
confirmPasswordInput,
confirmPasswordError,
"Passwords do not match"
);

isValid=false;

}

else{

showSuccess(
confirmPasswordInput,
confirmPasswordError
);

}

if(isValid){

localStorage.setItem(

"formData",

JSON.stringify({

name,
phone,
state,
gender:gender.value,
email,
password

})

);

successMsg.innerText="Form Submitted Successfully 🚀";

setTimeout(()=>{

successMsg.innerText="";

},3000);

form.reset();

document
.querySelectorAll("input,select")
.forEach(field=>{

if(field.type!=="radio"){

field.classList.remove("success");
field.classList.remove("error-input");

}

});

document
.querySelectorAll("small")
.forEach(item=>item.innerText="");

}

});

window.addEventListener("load",()=>{

const savedData=
JSON.parse(localStorage.getItem("formData"));

if(!savedData) return;

nameInput.value=savedData.name||"";
phoneInput.value=savedData.phone||"";
stateInput.value=savedData.state||"";
emailInput.value=savedData.email||"";
passwordInput.value=savedData.password||"";
confirmPasswordInput.value=savedData.password||"";

if(savedData.gender){

const genderRadio=document.querySelector(
`input[name="gender"][value="${savedData.gender}"]`
);

if(genderRadio){

genderRadio.checked=true;

}

}

});