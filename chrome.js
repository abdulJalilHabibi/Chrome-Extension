let myLead = [];

const inputEl = document.getElementById("input-el");
const inputBtn = document.getElementById("btn-el");

const UlEl = document.getElementById("ul-el");
const deletBtn = document.getElementById("delet-btn");

const tabBtn = document.getElementById("save-btn");

localStorage.setItem("myLead", JSON.stringify(myLead));
let leadFromLocalStorage = JSON.parse(localStorage.getItem("myLead"));
if (leadFromLocalStorage) {
  myLead = leadFromLocalStorage;
  render(myLead);
}

const tabs = [{ url: "https://www.linkedin.com/in/per-harald-borgen/" }];

tabBtn.addEventListener("click", function () {
  myLead.push(tabs[0].url);
  localStorage.setItem("myLead", JSON.stringify(myLead));
  render(myLead);
});

deletBtn.addEventListener("dblclick", function () {
  localStorage.clear();
  myLead = [];
  render(myLead);
});

inputBtn.addEventListener("click", function () {
  myLead.push(inputEl.value);
  inputEl.textContent = myLead;
  inputEl.value = "";
  render(myLead);
});

function render(lead) {
  let listItems = " ";
  for (let i = 0; i < lead.length; i++) {
    listItems += `<li>
                  <a
                  href ='${lead[i]}' target = '_blank'> ${lead[i]}
                  </a>
             </li>`;
  }
  UlEl.innerHTML = listItems;
}
