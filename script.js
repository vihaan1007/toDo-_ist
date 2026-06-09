//DOM

let addBtn = document.querySelector("#addBtn");
let delBtn = document.querySelector("#delBtn");
let cB = document.querySelector("#cBtn");
let taskIn = document.querySelector("#taskIn");
let urg = document.querySelector("#slcUr");
let tab = document.querySelector("table");
let ca = document.querySelector("#ca");
let percentage = document.querySelector("#per");

//color

const colors = ["#d8c8ff", "#b8e6ff", "#b8fff5", "#ffd6b8", "#f0c8ff"];

//mark as completed

cB.addEventListener("click", () => {
    let tr = document.querySelectorAll("tr");
    let taskName = taskIn.value;
    if(tr.length > 1) {
        tr.forEach((row) => {
            let firstTd = row.querySelector("td");

            if(firstTd && firstTd.textContent === taskName) {
                row.children[2].children[0].className = "p";
            }
        });
    };
})  

//add

addBtn.addEventListener("click", () => {
    let cn = Math.floor(Math.random() * (7 - 2 + 1)) + 2;
    let taskInv = taskIn.value;
    let urgv = urg.value;
    let u;
    
    let cc;
    if(urgv == "High") {
        u = "uh";
    } else if(urgv == "Medium") {
        u = "um";
    } else if(urgv == "Low") {
        u = "ul"
    };
    tab.innerHTML += `
        <tr>
            <td class = "tate">${taskInv}</td>
            <td class = "${u}t"><span class = "${u}">&bull;</span> ${urgv}</td>
            <td class = "${cc}t"><span class = "c">&bull;</span></td>
        </tr>
    `;
    let tate = document.querySelectorAll(".tate");
    tate[tate.length - 1].style.color = colors[cn - 2];
});

//clear all

ca.addEventListener("dblclick", () => {
    tab.innerHTML = `
    <tr>
        <th>Work</th>
        <th>Urgency</th>
        <th>Completed</th>
    </tr>
    `
});

//delete

delBtn.addEventListener("click", () => {
    let tr = document.querySelectorAll("tr");
    let taskName = taskIn.value;
    if(tr.length > 1) {
        tr.forEach((row) => {
            let firstTd = row.querySelector("td");

            if(firstTd && firstTd.textContent === taskName) {
                row.remove();
            };
        });
    };
});