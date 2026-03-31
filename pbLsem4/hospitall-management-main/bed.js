let TOTAL_BEDS = 100;


function getBeds(){
  return JSON.parse(localStorage.getItem("beds")) || [];
}

// Save beds in LocalStorage
function saveBeds(beds){
  localStorage.setItem("beds", JSON.stringify(beds));
}


function updateBedStatus(){
  let beds = getBeds();

  document.getElementById("totalBeds").innerHTML = TOTAL_BEDS;
  document.getElementById("allocatedBeds").innerHTML = beds.length;
  document.getElementById("availableBeds").innerHTML = TOTAL_BEDS - beds.length;
}


function allocate(){

  let pname = document.getElementById("pname").value;
  let pid = document.getElementById("pid").value;
  let bedType = document.getElementById("bedType").value;

  if(pname == "" || pid == "" || bedType == ""){
    alert(" Please fill all details!");
    return;
  }

  let beds = getBeds();


  if(beds.length >= TOTAL_BEDS){
    document.getElementById("msg").innerHTML = " No Beds Available!";
    document.getElementById("msg").style.color = "red";
    return;
  }

  // Check patient already allocated
  let already = beds.find(b => b.patientId === pid);

  if(already){
    alert(" This patient already has a bed allocated!");
    return;
  }

  // Bed number generate
  let bedNo = beds.length + 1;

  let bedData = {
    patientName: pname,
    patientId: pid,
    bedType: bedType,
    bedNumber: bedNo
  };

  beds.push(bedData);
  saveBeds(beds);

  document.getElementById("msg").innerHTML =
    " Bed Allocated Successfully! Bed No: " + bedNo;

  document.getElementById("msg").style.color = "green";


  document.getElementById("pname").value = "";
  document.getElementById("pid").value = "";
  document.getElementById("bedType").value = "";

  loadBedTable();
  updateBedStatus();
}


function loadBedTable(){
  let beds = getBeds();
  let tableBody = document.getElementById("bedTableBody");

  tableBody.innerHTML = "";

  beds.forEach((bed, index) => {
    tableBody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bed.patientName}</td>
        <td>${bed.patientId}</td>
        <td>${bed.bedType}</td>
        <td>${bed.bedNumber}</td>
    
      </tr>
    `;
  });
}

function discharge(){

  let pass = prompt("Enter Admin Password to discharge:");

  if(pass === "lifesaver"){  
    localStorage.removeItem("beds");
    document.getElementById("bedTableBody").innerHTML = "";
  
  
  }
  else{
    alert(" Wrong Password! Only Admin can discharge.");
  }
}


window.onload = function(){
  loadBedTable();
  updateBedStatus();
};