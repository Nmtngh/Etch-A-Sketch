const container = document.querySelector(".container")

function tambahDiv(sebanyak) {
    if(sebanyak > 100) return
    container.innerHTML = ""
    container.style.setProperty("--n", sebanyak)

    for(i = 1; i <= sebanyak * sebanyak; i++) {
        const div = document.createElement("div")
        div.classList.add("newDiv")
        container.appendChild(div)
    }

    const kotakGambar = document.querySelectorAll(".newDiv")

    kotakGambar.forEach(kotak => {
    kotak.addEventListener("mouseenter", function() {
        kotak.classList.add("newDiv-aktif")
    })
});

}


