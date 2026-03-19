var a = 10
a = 20
console.log(a);

    var a = 30
    console.log(a)
    
    var a = 50+40

console.log(a)

function add(a, b){
    console.log(a+b)
}
    add(10, 20)


function add(a, b){
    return a+b
}
   
function printDetails(data){
    console.log("Printting....." + data)
}
printDetails(add(10, 20))

add(10, 20)

function add(a, b){
    console.log(a+b)

}

//const add = (a, b) => {
//    console.log(a+b)
//}
//add(10, 20)
//add(50, 50)


//Event Handling
//mouse --> one click

function handleclick(){
    document.getElementById("main").style.display = "none";
}

function first(){

    document.getElementById("main2").style.backgroundColor = "red";
}

function second(){
    document.getElementById("main1").style.backgroundColor = "blue";
}


function firstbtn(){
    document.getElementById("text").innerHTML = "Yes, you are good";
}
function secondbtn(){
    document.getElementById("btn").style.display = "none";
}


function test(){
    setTimeout(() => {
        setTimeout(() => {
            console.log("js")
        }, 1000)
    })
    setTimeout(() => {
        console.log("java")
    }, 1000)
}
test();
console.log("python")


var a = 10
var b = 20
var c = a + b
console.log(c)


//    function test(){
  //  var count = 10
  //  setInterval(() => {
    //    count = count + 1;
      //  console.log(count)
  //  }, 1000)
//}

