const numbers = [1, 2, 3];
numbers[10] = 11;
console.log(numbers)


var form = document.querySelector(".loginform");
form.style.visibility="hidden";
var login = document.querySelector("#loginbtn");

login.onclick= function(){
    form.style.visibility="visible";
}
var submit = document.querySelector(".Submitbtn");
submit.onclick = function(){
    form.style.visibility="hidden";
}
