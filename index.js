let numberOfDrumButtons = document.querySelectorAll('.drum').length;

for (let i = 0; i < numberOfDrumButtons; i++) {
    document.querySelectorAll('.drum')[i].addEventListener('click', function() {
        playSound(this.innerHTML);
    });
}

document.addEventListener('keypress', function(e) {
    playSound(e.key);
    buttonAnimation(e.key);
})

function playSound(key) {
    switch (key) {
        case 'w':
            let tom1 = new Audio('sounds/tom-1.mp3');
            tom1.play().then(r => {});
            break;
        case 'a':
            let tom2 = new Audio('sounds/tom-2.mp3');
            tom2.play().then(r => {});
            break;
        case 's':
            let tom3 = new Audio('sounds/tom-3.mp3');
            tom3.play().then(r => {});
            break;
        case 'd':
            let tom4 = new Audio('sounds/tom-4.mp3');
            tom4.play().then(r => {});
            break;
        case 'j':
            let snare = new Audio('sounds/snare.mp3');
            snare.play().then(r => {});
            break;
        case 'k':
            let crash = new Audio('sounds/crash.mp3');
            crash.play().then(r => {});
            break;
        case 'l':
            let kick = new Audio('sounds/kick-bass.mp3');
            kick.play().then(r => {});
            break;
        default:
            break;
    }
}


function buttonAnimation(currentKey) {
    let activeButton = document.querySelector(`.${currentKey}`);
    activeButton.classList.add('pressed');
    setTimeout(() => activeButton.classList.remove('pressed'), 100);
}

