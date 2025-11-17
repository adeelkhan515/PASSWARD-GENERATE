

function adeelkhan(){
    
    
let random = "adeelkhaankdinc,acaskhcueakjs cjka"

let passward = ""
for (let i = 0; i < 12; i++){
    passward += random[Math.floor(Math.random() *34)]

}
  document.getElementById("message").innerText = "Your Password: " + passward;

console.log(random.length)
console.log(passward);
}
