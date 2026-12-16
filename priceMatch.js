const submitted = document.getElementById(submit);
if(submitted){
    submitted.addEventListener("click", function(){    
        let a1 = document.getElementById("poa");
        let a2 = document.getElementById("ptoa");
        let a3 = document.getElementById("ptha");
        let a4 = document.getElementById("pfa");
        if(a1>17 && a2<17 && a3<17 && a4<17){
            alert("Atleast One person must be 18 or above");
        }
        let checkin = new Date(document.getElementById("cid").value);
        let checkout = new Date(document.getElementById("cod").value);
        if (checkout <= checkin) {
            alert("Check-out date must be after check-in date!");
            return;
        }   
        let difference = checkout - checkin;
        let days = difference / (1000 * 60 * 60 * 24);
        let ana = document.getElementById(nac); 
        localStorage.setItem("day",days);
        localStorage.setItem("ac",ana);
    });
}
let price = 0;
if(nac=="ac"){
    price = 750;
}
else{
    price = 500;
}
const day = document.getElementById("d");
if(day){
    const nights = localStorage.getItem("days");
    d.textContent = nights;
}