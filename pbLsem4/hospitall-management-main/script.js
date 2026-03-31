  function appointment(){  
  window.location.href="appoinment.html";
  
  
 }

    function drportfolia(){
      window.location.href="drportfolia.html";
  

  }

  function openForm() {
     
    document.getElementById("appointmentForm").style.display = "block";
}

function closeForm() {
  
    document.getElementById("appointmentForm").style.display = "none";
}

function emergence(){
   window.location.href="emergence.html";
}

function machinesss(){
  window.location.href="machines.html";
}
function generateBill(){

let patientId = document.getElementById("patientId").value;
let name = document.getElementById("pname").value;
let date = document.getElementById("date").value;

let consultation = Number(document.getElementById("consultation").value);
let medicine = Number(document.getElementById("medicine").value);
let lab = Number(document.getElementById("lab").value);
let room = Number(document.getElementById("room").value);
if( patientId===""|| name===""|| date===""|| consultation===""|| medicine===""|| lab==="" || room===""){
  alert("all the enter shoud be mandatory  ")
  return false;

}

let subtotal = consultation + medicine + lab + room;

let gst = subtotal * 0.18;

let total = subtotal + gst;

let bill = `
Patient ID: ${patientId} 
Patient Name: ${name} 
Date: ${date} 
Consultation Fee: ₹${consultation} 
Medicine Cost: ₹${medicine}
Lab Test Cost: ₹${lab} 
Room Charges: ₹${room} 
Subtotal: ₹${subtotal} 
GST (18%): ₹${gst.toFixed(2)} 

<b>Total Bill: ₹${total.toFixed(2)}
`;

document.getElementById("billOutput").innerHTML = bill;


// Save in localStorage

let billData = {
patientId,
name,
date,
consultation,
medicine,
lab,
room,
subtotal,
gst,
total
};

localStorage.setItem("hospitalBill", JSON.stringify(billData));

}


function printBill(){

window.print();
}





 function bookAppointment(){

      let name = document.getElementById("pname").value;
      let date = document.getElementById("date").value;
      let doctor = document.getElementById("doctor").value;
      let time = document.getElementById("time").value;
      let priority = document.getElementById("priority").value;

      if(name == ""){
        alert("Enter Patient Name!");
        return;
      }

      if(date == ""){
        alert("Select Appointment Date!");
        return;
      }

      if(doctor == "Select Doctor"){
        alert("Select Doctor!");
        return;
      }

      if(time == "Select Time Slot"){
        alert("Select Time Slot!");
        return;
      }

      let appointment = {
        patientName: name,
        appointmentDate: date,
        doctorName: doctor,
        appointmentTime: time,
        priority: priority
      };

      let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

      appointments.push(appointment);

      localStorage.setItem("appointments", JSON.stringify(appointments));

      document.getElementById("result").innerHTML = " Appointment Saved Successfully!";
      document.getElementById("result").style.color = "green";

      loadAppointments();

      document.getElementById("pname").value = "";
      document.getElementById("date").value = "";
      document.getElementById("doctor").value = "Select Doctor";
      document.getElementById("time").value = "Select Time Slot";
      document.getElementById("priority").value = "Normal";
    }

    function loadAppointments(){
      let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
      let tableBody = document.getElementById("tableBody");

      tableBody.innerHTML = "";

      appointments.forEach((app, index) => {
        tableBody.innerHTML += `
          <tr>
            <td>${index+1}</td>
            <td>${app.patientName}</td>
            <td>${app.appointmentDate}</td>
            <td>${app.doctorName}</td>
            <td>${app.appointmentTime}</td>
            <td>${app.priority}</td>
          </tr>
        `;
      });
    }
function clearAppointments(){

  let pass = prompt("Enter Admin Password to Clear Appointments:");

  if(pass === "lifesaver"){  
    localStorage.removeItem("appointments");
    document.getElementById("tableBody").innerHTML = "";
    document.getElementById("result").innerHTML = " All appointments cleared by Admin!";
    document.getElementById("result").style.color = "green";
  }
  else{
    alert(" Wrong Password! Only Admin can clear appointments.");
  }
}




let pass1 = "lifesaver";


window.onload = function () {
  showBookings();
};


document.getElementById("emergencyForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let gender = document.getElementById("gender").value;
  let contact = document.getElementById("contact").value;
  let type = document.getElementById("type").value;
  let address = document.getElementById("address").value;
  let ambulance = document.getElementById("ambulance").value;

  if (contact.length < 10) {
    alert("Enter valid contact number!");
    return;
  }

  let bookingData = {
    name,
    age,
    gender,
    contact,
    type,
    address,
    ambulance,
    time: new Date().toLocaleString()
  };

  let bookings = JSON.parse(localStorage.getItem("emergencyBookings")) || [];

  bookings.push(bookingData);

  localStorage.setItem("emergencyBookings", JSON.stringify(bookings));

  if (ambulance === "Yes") {
    alert("Ambulance request received! Ambulance will reach soon.");
  } else {
    alert("Booking confirmed. Please reach hospital immediately.");
  }

  document.getElementById("emergencyForm").reset();

  showBookings();
});


function showBookings() {
  let bookings = JSON.parse(localStorage.getItem("emergencyBookings")) || [];
  let result = document.getElementById("result");

  if (bookings.length === 0) {
    result.innerHTML = "<h3>No Emergency Bookings Found!</h3>";
    return;
  }

  let output = "<h3>Emergency Booking List</h3>";

  bookings.forEach((b, index) => {
    output += `
      <div class="booking-box">
        <b>Booking #${index + 1}</b><br><br>

        <b>Name:</b> ${b.name} <br>
        <b>Age:</b> ${b.age} <br>
        <b>Gender:</b> ${b.gender} <br>
        <b>Contact:</b> ${b.contact} <br>
        <b>Emergency Type:</b> ${b.type} <br>
        <b>Address:</b> ${b.address} <br>
        <b>Ambulance:</b> ${b.ambulance} <br>
        <b>Time:</b> ${b.time} <br>

        <button class="delete-btn" onclick="deleteBooking(${index})">
          Delete Booking
        </button>
      </div>
    `;
  });

  result.innerHTML = output;
}

function deleteBooking(index) {
  let pass = prompt("Enter Admin Password to Delete Booking:");

  if (pass !== pass1) {
    alert("Wrong Password! Only admin can delete.");
    return;
  }

  let bookings = JSON.parse(localStorage.getItem("emergencyBookings")) || [];

  bookings.splice(index, 1);

  localStorage.setItem("emergencyBookings", JSON.stringify(bookings));

  showBookings();
  alert("Booking Deleted Successfully!");
}


function clearBookings() {
  let pass = prompt("Enter Admin Password to Clear All Appointments:");

  if (pass !== pass1) {
    alert("Wrong Password! Only admin can clear bookings.");
    return;
  }

  localStorage.removeItem("emergencyBookings");

  showBookings();
  alert("All bookings cleared!");
}




























function register() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (!user || !pass) {
        alert("Fill all fields!");
        return;
    }

    localStorage.setItem("user", user);
    localStorage.setItem("pass", pass);

    alert("Registered! Now Login.");
}

function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === localStorage.getItem("user") &&
        pass === localStorage.getItem("pass")) {

        // redirect to hospital management page
        window.location.href = "hospitalmanagement.html";

    } else {
        alert("Invalid credentials!");
    }
}



//toggle kapil//

let btn1 = document.querySelector(".btn1");
let innerbtn1 = document.querySelector(".innerbtn1");
let body = document.querySelector("body");
let hero = document.querySelector(".hero");

let change = "white";

btn1.addEventListener('click',()=>{
innerbtn1.classList.toggle("slide");
innerbtn1.classList.toggle("iconchange");
innerbtn1.classList.toggle("dark");

if(change==="black"){
change = "white";
body.style.backgroundColor=change;
}else{
change = "black";
body.style.backgroundColor=change;
}

 
});



 

