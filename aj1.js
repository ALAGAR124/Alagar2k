function registerpage(){
    window.location.href="register.html";
}
function donate(){
    window.location.href="donate1.html";
}
document.getElementById("regForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const gender = document.querySelector('input[name="Gen"]:checked')?.value || "Not specified";
    const mobile = document.getElementById("mobile").value;
    const checkup = document.getElementById("checkup").value;
    const tableBody = document.getElementById("patientTable").querySelector("tbody");
    const newRow = tableBody.insertRow();
    newRow.insertCell(0).textContent = name;
    newRow.insertCell(1).textContent = age;
    newRow.insertCell(2).textContent = gender;
    newRow.insertCell(3).textContent = mobile;
    newRow.insertCell(4).textContent = checkup;

    document.getElementById("regForm").reset();
});
