function soat() {
    let d = new Date()
    let h = d.getHours()
    let m = d.getMinutes()
    let s = d.getSeconds()

    if (h < 10) h = "0" + h
    if (m < 10) m = "0" + m
    if (s < 10) s = "0" + s

    document.getElementById("soat").innerText = h + ":" + m + ":" + s
}

soat()
setInterval(soat, 1000)

const buttons = document.querySelectorAll('button');


buttons.forEach(button => {
    button.addEventListener('click', () => {
        alert('Coming soon!');
    });

});

