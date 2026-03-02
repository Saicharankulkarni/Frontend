const API = "https://photo-booking-backend.onrender.com";

let token = localStorage.getItem("token") || "";
let email = localStorage.getItem("email") || "";

/* AUTO LOGIN */
window.onload = () => {
if(token){
showDashboard();
}
};

/* UI CONTROLS */
function hideAll() {
document.getElementById("dashboardSection").classList.add("hidden");
document.getElementById("createSection").classList.add("hidden");
document.getElementById("bookingSection").classList.add("hidden");
document.getElementById("profileSection").classList.add("hidden");
document.getElementById("photographerSection").classList.add("hidden");
}

function showDashboard() {
hideAll();
document.getElementById("dashboardSection").classList.remove("hidden");
}

function showCreate() {
hideAll();
document.getElementById("createSection").classList.remove("hidden");
}

function showBookings() {
hideAll();
document.getElementById("bookingSection").classList.remove("hidden");
getBookings();
}

function showProfile() {
hideAll();
document.getElementById("profileSection").classList.remove("hidden");
document.getElementById("profileEmail").innerText = "Email: " + email;
}

function showPhotographers() {
hideAll();
document.getElementById("photographerSection").classList.remove("hidden");
loadPhotographers();
}

function toggleMenu() {
document.getElementById("sidebar").classList.toggle("hidden");
}

/* LOGOUT */
function logout() {
localStorage.removeItem("token");
localStorage.removeItem("email");
token = "";
email = "";
alert("Logged out");
location.reload();
}

/* PAYMENT */
function payNow() {
alert("Redirecting to payment...");
setTimeout(() => {
alert("Payment Successful 🎉");
createBooking();
}, 1500);
}

/* CREATE BOOKING */
async function createBooking() {
const name = document.getElementById("name").value;
const event = document.getElementById("event").value;
const date = document.getElementById("date").value;

```
const res = await fetch(API + "/book", {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
    },
    body: JSON.stringify({ name, event, date })
});

if(res.ok){
    alert("Booking Created 🎉");
    getBookings();
}else{
    alert("Error creating booking");
}
```

}

/* GET BOOKINGS */
async function getBookings() {
const res = await fetch(API + "/bookings", {
headers: { "Authorization": "Bearer " + token }
});

```
const data = await res.json();
const list = document.getElementById("bookingList");
list.innerHTML = "";

data.forEach(b => {
    const card = document.createElement("div");
    card.className = "bg-white p-4 shadow rounded mt-2";

    card.innerHTML =
    '<h3 class="font-bold">'+ b.name +'</h3>' +
    '<p>'+ b.event +'</p>' +
    '<p class="text-gray-500">'+ b.date +'</p>' +

    '<label>Rate:</label>' +
    '<select onchange="rateBooking(\''+ b._id +'\', this.value)">' +
        '<option>⭐1</option>' +
        '<option>⭐2</option>' +
        '<option>⭐3</option>' +
        '<option>⭐4</option>' +
        '<option>⭐5</option>' +
    '</select><br><br>' +

    '<button onclick="deleteBooking(\''+ b._id +'\')" class="text-red-500">Delete</button>';

    list.appendChild(card);
});
```

}

/* DELETE */
async function deleteBooking(id) {
await fetch(API + "/bookings/" + id, {
method: "DELETE",
headers: { "Authorization": "Bearer " + token }
});
getBookings();
}

/* RATING */
function rateBooking(id, rating) {
alert("Rated ⭐ " + rating);
}

/* PHOTOGRAPHERS */
function loadPhotographers() {

```
const photographers = [
    {name:"Sai Studios", rating:4.5},
    {name:"Dream Clicks", rating:4.2},
    {name:"Moment Makers", rating:4.8}
];

const list = document.getElementById("photographerList");
list.innerHTML = "";

photographers.forEach(p => {
    const card = document.createElement("div");
    card.className = "bg-white p-4 shadow rounded";
    card.innerHTML =
    '<h3 class="font-bold">'+ p.name +'</h3>' +
    '⭐ ' + p.rating;
    list.appendChild(card);
});
```

}
