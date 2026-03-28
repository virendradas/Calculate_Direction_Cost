function calculate() {
  let distance = document.getElementById("distance").value;
  let mileage = document.getElementById("mileage").value;
  let fuelPrice = document.getElementById("fuelPrice").value;
  let vehicle = document.getElementById("vehicle").value;

  if (distance === "" || mileage === "" || fuelPrice === "") {
    alert("Please fill all fields");
    return;
  }

  let fuelNeeded = distance / mileage;
  let totalCost = fuelNeeded * fuelPrice;

  document.getElementById("result").innerHTML =
    `Vehicle: ${vehicle.toUpperCase()} <br>
     Fuel Needed: ${fuelNeeded.toFixed(2)} L <br>
     Total Cost: ₹${totalCost.toFixed(2)}`;
}