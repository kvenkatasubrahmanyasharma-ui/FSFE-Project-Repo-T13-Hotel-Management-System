const submitted = document.getElementById("submit");

if (submitted) {
  submitted.addEventListener("click", function () {
    let a1 = Number(document.getElementById("poa").value);
    let a2 = Number(document.getElementById("ptoa").value);
    let a3 = Number(document.getElementById("ptha").value);
    let a4 = Number(document.getElementById("pfa").value);

    if (a1 < 18 && a2 < 18 && a3 < 18 && a4 < 18) {
      alert("At least one person must be 18 or above");
      return;
    }

    let checkin = new Date(document.getElementById("cid").value);
    let checkout = new Date(document.getElementById("cod").value);

    if (checkout <= checkin) {
      alert("Check-out date must be after check-in date!");
      return;
    }

    let difference = checkout - checkin;
    let days = difference / (1000 * 60 * 60 * 24);
    let ana = document.getElementById("nan").value;

    localStorage.setItem("day", days);
    localStorage.setItem("ac", ana);

    let price = ana === "ac" ? 750 : 500;
    document.getElementById("d").textContent = days;
  });
}

