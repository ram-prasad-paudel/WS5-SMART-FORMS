const form = document.getElementById("signupForm");
const errorSummary = document.getElementById("errorSummary");
const dataList = document.getElementById("dataList");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

window.addEventListener("load", () => {

const draft = JSON.parse(localStorage.getItem("draft"));

if(draft){

nameInput.value = draft.name || "";
emailInput.value = draft.email || "";
phoneInput.value = draft.phone || "";

}

displaySubmissions();

});

function saveDraft(){

const draftData = {

name: nameInput.value,
email: emailInput.value,
phone: phoneInput.value

};

localStorage.setItem("draft", JSON.stringify(draftData));

}

form.addEventListener("input", saveDraft);

form.addEventListener("submit", function(event){

event.preventDefault();

let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

const newSubmission = {

name: nameInput.value,
email: emailInput.value,
phone: phoneInput.value

};

submissions.push(newSubmission);

localStorage.setItem("submissions", JSON.stringify(submissions));

displaySubmissions();

localStorage.removeItem("draft");

form.reset();

});
function displaySubmissions(){

dataList.innerHTML = "";

let submissions = JSON.parse(localStorage.getItem("submissions")) || [];

submissions.forEach(item => {

const li = document.createElement("li");

li.textContent =
`Name: ${item.name} | Email: ${item.email} | Phone: ${item.phone}`;

dataList.appendChild(li);

});

}

phoneInput.addEventListener("blur", () => {

let value = phoneInput.value.replace(/\D/g, "");

if(value.length === 10){

phoneInput.value =
value.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");

}

});