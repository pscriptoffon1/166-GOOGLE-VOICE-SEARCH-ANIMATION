function all() {
function box1() {
    $('.box1').animate({
        top: '20px',
    }, 1000);
}
setTimeout(box1, 1000);

function box11() {
    $('.box1').animate({
        top: '-10px',
    }, 1000);
}
setTimeout(box11, 2000);

function box2() {
    $('.box2').animate({
        top: '20px',
    }, 1000);
}
setTimeout(box2, 1500);

function box22() {
    $('.box2').animate({
        top: '-10px',
    }, 1000);
}
setTimeout(box22, 2500);

function box3() {
    $('.box3').animate({
        top: '20px',
    }, 1000);
}
setTimeout(box3, 2000);

function box33() {
    $('.box3').animate({
        top: '-10px',
    }, 1000);
}
setTimeout(box33, 3000);

function box4() {
    $('.box4').animate({
        top: '20px',
    }, 1000);
}
setTimeout(box4, 2500);

function box44() {
    $('.box4').animate({
        top: '-10px',
    }, 1000);
}
setTimeout(box44, 3500);
}
all();
setInterval(all, 2000);
