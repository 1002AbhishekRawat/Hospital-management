<?php
$conn = mysqli_connect("localhost", "root", "", "test_db");

if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}

$msg = "";

if (isset($_POST['Calculate'])) {

    $name = $_POST['name'];
    $age = $_POST['age'];
    $weight = isset($_POST['weight']) ? floatval($_POST['weight']) : 0;
    $height = isset($_POST['height']) ? floatval($_POST['height']) : 0; 
    $gender = $_POST['gender'];

    $heightInMeters = $height / 100; 

    if ($heightInMeters > 0) {
        $bmi = $weight / ($heightInMeters * $heightInMeters);
    } else {
        $bmi = 0; 
    }

    if ($bmi < 18.5) {
        $status = "Underweight";
    } elseif ($bmi <= 24.9) {
        $status = "Normal weight";
    } elseif ($bmi <= 29.9) {
        $status = "Overweight";
    } else {
        $status = "Obese";
    }

    $sql = "INSERT INTO users (name, age, gender, weight, height, bmi, status)
            VALUES ('$name', '$age', '$gender', '$weight', '$height', '$bmi', '$status')";

    if (mysqli_query($conn, $sql)) {
        $msg = "BMI: $bmi ($status) - Data saved!";
    } else {
        $msg = "Error: " . mysqli_error($conn);
    }
}


?>

<html>
<head>
    <title>BMI Calculator</title>
</head>
<link rel="stylesheet" href="style.css"/>

<body>

<img src="meter.png" style="background-color: #80b1bb00">

<div class = "container">
<form method="POST">
    <h1>BMI CALCULATOR</h1>
    <label>Name</label>
    <input type="text" class="inputbox" name="name" required><br><br>

    <label>Age</label>
    <input type="number" class="inputbox" name="age" required><br><br>

    <label>Gender</label><br>
    <input type="radio" class="inputbox" name="gender" value="Male" required> Male
    <input type="radio" class="inputbox" name="gender" value="Female" required> Female<br><br>

   <label>Weight (kg)</label>
<input type="range" min="0" max="200" value="0" id="slider1" name="weight" required>
<p id="kgslider">MAX</p>

<label>Height (cm)</label>
<input type="range" min="0" max="500" value="0" id="slider2" name="height" required>
<p id="cmslider">MIN</p>
   
    <button name="Calculate" value="Calculate" class="button1">Calculate</button>
    <button class="dwnld">DOWNLOAD IN EXCEL</button>
    <h2><?php echo $msg; ?></h2>
</form>

</div>

<div class="needle"></div>
<input type="text" class="inputbx">
</body>
</html>

<style>

body {
    margin: 0;
    height: 100vh;
    background: linear-gradient(to bottom, #bdd9da, #4facfe, #80b1bb);
}

.dwnld{
    height:30px;
}

.container {
    height: 450px;
    width: 400px;
    margin: 160px;
    background: white;
    padding: 35px;
    border-radius: 10px;
    box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    display: flex;
    align-items:center;
    justify-content:center;
    transition : 0.5s all ease;
}

.inputbox{
height:26px;
border :1px solid black;
border-radius:5px;
box-shadow: inset 2px 2px solid black;
}

.button1 {
    width: 100%;
    padding: 12px;
    background: #d32f2f;
    color: white;
    border: none;
    border-radius: 5px;
    font-size: 16px;
    cursor: pointer;
    transition : 0.5s all ease;
}

.button1:hover {
    background: #b71c1c;
    transform:scale(1.05);
}

h2{
    font : 18px solid black;
    font-weight: bold;
}

h1{
  font:blue;
}

.container:hover{
    transform:scale(1.01);
}

.needle{
    background-color: black;
    height: 160px;
    width: 100px;
    clip-path: polygon(46% 0, 41% 100%, 51% 100%);
    position:absolute;
    left:75%;
    top:45%;
    transform: translateX(-50%) rotate(-90deg); 
    transform-origin: bottom center;
    transition: 0.5s all ease;
}


img{
    width: 450px;
    position:absolute;
    top:40%;
    left:58%;
    background-color: #bdd9da; 
    transition : 0.5s all ease;
}
.inputbx {
    height: 36px;
    border: 1px solid black;
    border-radius: 5px;
    box-shadow: inset 2px 2px 2.5px black; 
    position: absolute;
    left: 68%;
    top: 76%;
}

img:hover {
    transform: scale(1.1);
}

.inputbx img:hover {
    transform: scale(1.1);
}
</style>

<script>
let weight = document.querySelector("#kgslider");
let height = document.querySelector("#cmslider");
let slider1 = document.querySelector("#slider1");
let slider2 = document.querySelector("#slider2");
let inputbx = document.querySelector(".inputbx");

weight.textContent = slider1.value;
height.textContent = slider2.value;
weight.style.fontSize="20px";
height.style.fontSize="20px";

slider1.addEventListener('input', ()=>{
    if(slider1.value >=0 && slider1.value <=50){
        weight.style.fontSize="21px";
        weight.style.color="blue";
    }
    else if(slider1.value >=51 && slider1.value <=70){
        weight.style.fontSize="21px";
        weight.style.fontWeight = "bold";
        weight.style.color="darkgreen";
    }
    else{
        weight.style.fontSize="21px";
        weight.style.color="red";   
    }
    weight.textContent = slider1.value;
});

slider2.addEventListener('input', ()=>{
    if(slider2.value >=0 && slider2.value <=90){
        height.style.fontSize="21px";
        height.style.color="blue";
    }
    else if(slider2.value >=91 && slider2.value <=170){
        height.style.fontSize="21px";
        height.style.fontWeight = "bold";
        height.style.color="darkgreen";
    }
    else{
        height.style.fontSize="21px";
        height.style.color="red";   
    }
    height.textContent = slider2.value;
});

<?php if (isset($bmi)) : ?>
    inputbx.value = <?php echo $bmi; ?>;
<?php else: ?>
    inputbx.value = "";
<?php endif; ?>


let needle = document.querySelector(".needle");
function updateNeedle(bmiValue) {
    let minBmi = 0;
    let maxBmi = 55; 

    let rotation = ((bmiValue - minBmi) / (maxBmi - minBmi)) * 180 - 90;

    if (bmiValue >= 35) {
        needle.style.transform = "translateX(-50%) rotate(90deg)";
    } 
    else if (bmiValue <= 18.5) {
        needle.style.transform = "translateX(-50%) rotate(-90deg)";
    } 
    else {
        needle.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
    }
}

<?php if (isset($bmi) && $bmi > 0) : ?>
    updateNeedle(<?php echo $bmi; ?>);
<?php else: ?>
    updateNeedle(0); 
<?php endif; ?>



<?php if (!isset($bmi) || $bmi == 0) : ?>
    slider1.value = 0;
    slider2.value = 0;
    weight.textContent = "MAX";
    height.textContent = "MIN";
    inputbx.value = "";
    updateNeedle(0);
<?php endif; ?>

</script>