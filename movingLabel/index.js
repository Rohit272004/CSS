let btn = document.querySelector("button");
let body = document.querySelector("body");
let whitemode = localStorage.getItem("whitemode");
if (whitemode === "active") enableWhite();

function enableWhite() {
    body.classList.add("white");
    localStorage.setItem("whitemode","active");
}

function disableWhite() {
    body.classList.remove("white");
    localStorage.setItem("whitemode",null);
}


btn.addEventListener("click" ,()=>{
    body.classList.add("white");
    whitemode = localStorage.getItem("whitemode");
    whitemode != "active" ? enableWhite() : disableWhite()
});

