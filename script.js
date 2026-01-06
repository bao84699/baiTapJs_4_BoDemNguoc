let start = document.getElementById("start");
let stop = document.getElementById("stop");
let reset = document.getElementById("reset");
let display = document.getElementById("display");
let enter = document.getElementById("input");
let input;
let kt2 = 0;
let m = 0;
let s = 0;
const sound = new Audio("Media2.mp3")

enter.addEventListener("click", ()=> {
    if (kt2 == 0){
        input = Number(prompt("Nhập thời gian (giây): "));
    }
    hienthi(input);
})

start.addEventListener("click", ()=> {
    if ( kt2 == 0){
        kt2 = setInterval(()=> {
            if (s > 1){
                s-=1;
            }
            else if (m > 0){
                m-=1;
                s = 59;
            }
            else {
                s = 0;
                clearInterval(kt2);
                kt2 = 0;
                Swal.fire("Hết giờ !");
                sound.play();
                input = null;
            }
            display.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
        },1000)
    }
})

function hienthi(x) {
    if (x <= 0 || x == null){
        alert("Giá trị nhập vào không hợp lệ !");
    }
    else if (x > 60){
        m = Math.floor(x / 60);
        s = x % 60;
    }
    else {
        s = x;
    }
    display.textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

reset.addEventListener("click", ()=> {
    clearInterval(kt2);
    kt2 = 0;
    input = null;
    m = s = 0;
    display.textContent = "00:00";
})

stop.addEventListener("click", ()=> {
    clearInterval(kt2)
    kt2 = 0;
})