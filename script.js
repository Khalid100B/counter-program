let count = 0;
let counterDisplay = document.querySelector("#counterDisplay");
let decreaseBtn = document.querySelector("#decreaseBtn");
let increaseBtn = document.querySelector("#increaseBtn");
let resetBtn = document.querySelector("#resetBtn");

increaseBtn.addEventListener('click', () => {
    count++;
    counterDisplay.textContent = count;
});

decreaseBtn.addEventListener('click', () => {
    count--;
    counterDisplay.textContent = count;
});

resetBtn.addEventListener('click', () => {
    count = 0;
    counterDisplay.textContent = count;
});


