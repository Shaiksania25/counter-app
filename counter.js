let count = 0;
let head = document.querySelector("#head");
let incBtn = document.querySelector("#increase");
let decBtn = document.querySelector("#decrease");
let resetBtn = document.querySelector("#reset");
incBtn.addEventListener("click",
    function(){
        count++;
        head.innerText = count;
    });
    decBtn.addEventListener("click",
    function(){
        count--;
        head.innerText = count;
    });
    resetBtn.addEventListener("click",
    function(){
        count = 0;
        head.innerText = count;
    });
