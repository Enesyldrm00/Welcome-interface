
let userName = prompt("Lütfen Adınızı Giriniz:");
let myNameSpan = document.querySelector("#myName");

if (userName && userName.length > 0) {
    myNameSpan.innerHTML = `${userName}`;
} else {
    myNameSpan.innerHTML = "Misafir";
}


function showTime() {
    let date = new Date();
    let h = date.getHours();
    let m = date.getMinutes();
    let s = date.getSeconds();
    let d = date.getDay();

    let days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    let dayName = days[d];

    h = h < 10 ? "0" + h : h;
    m = m < 10 ? "0" + m : m;
    s = s < 10 ? "0" + s : s;

    let clockElement = document.querySelector("#myClock");
    clockElement.innerHTML = `${h}:${m}:${s} ${dayName}`;
    
 
    setTimeout(showTime, 1000);
}


showTime();