
let userName = prompt("Welcome to WanderLite! What is your name?");


if (userName) {
    document.getElementById("welcome-msg").innerText = "Welcome, " + userName + "! Explore these destinations:";
}


let weatherPref = prompt("Do you prefer 'Hot' or 'Cold' weather?");
if (weatherPref.toLowerCase() === "hot") {
    alert("We recommend the Grand Canyon for your next trip!");
} else if (weatherPref.toLowerCase() === "cold") {
    alert("New York City in the winter is perfect for you!");
} else {
    alert("Explore both to find your favorite!");
}


let wantsDiscount = confirm("Would you like to see our current travel deals?");
if (wantsDiscount) {
    console.log("User wants discounts. Redirecting logic would go here.");
}


let userBgColor = prompt("Type a color (like 'lightblue' or 'papayawhip') to theme your page:");
if (userBgColor) {
    document.body.style.backgroundColor = userBgColor;
}