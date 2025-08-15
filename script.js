let ota = document.querySelector(".notifications")
let one_btn = document.querySelector(".one")
let two_btn = document.querySelector(".two")
let three_btn = document.querySelector(".three")

one_btn.addEventListener("click", () => {
    let notification = document.createElement("div")
    notification.classList.add("message1")
    let x_btn = document.createElement("span")
    x_btn.innerHTML = "x"
    notification.innerHTML = `Well done!`
    notification.append(x_btn)
    ota.append(notification)
    setTimeout(() => {
        notification.remove()
    }, 2000)
})

ota.addEventListener("click", (e) => {
    if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove()
    }
})

two_btn.addEventListener("click", () => {
    let notification = document.createElement("div")
    notification.classList.add("message2")
    let x_btn = document.createElement("span")
    x_btn.innerHTML = "x"
    notification.innerHTML = `Warning!`
    notification.append(x_btn)
    ota.append(notification)
    setTimeout(() => {
        notification.remove()
    }, 2000)
})

three_btn.addEventListener("click", () => {
    let notification = document.createElement("div")
    notification.classList.add("message3")
    let x_btn = document.createElement("span")
    x_btn.innerHTML = "x"
    notification.innerHTML = `Oh snap!<br>Change a few things up and try submitting again.`
    notification.append(x_btn)
    ota.append(notification)
    setTimeout(() => {
        notification.remove()
    }, 2000)})