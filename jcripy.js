let n = Number(prompt("qaysi kara jadvali kerak:"))
for(let i = 1; i<=n; i++){
    console.log(i+"*"+n+"="+i*n)
}
let son = prompt("Son kiriting:");

if (son % 2 == 0) {
   console.log("Bu son juft");
} else {
   console.log("Bu son toq");
}
let son1 = prompt("Birinchi sonni kiriting:");
let son2 = prompt("Ikkinchi sonni kiriting:");

if (son1 > son2) {
    console.log("Kattasi: " + son1);
} else if (son2 > son1) {
    console.log("Kattasi: " + son2);
} else {
   console.log("Ikkala son teng");
}
let tugilganYil = prompt("Tug‘ilgan yilingizni kiriting:");
let hozirgiYil = new Date().getFullYear();

let yosh = hozirgiYil - tugilganYil;

console.log("Sizning yoshingiz: " + yosh);
let a = prompt("1-sonni kiriting:");
let b = prompt("2-sonni kiriting:");
let c = prompt("3-sonni kiriting:");

let max = a;

if (b > max) {
    max = b;
}
if (c > max) {
    max = c;
}

console.log("Eng katta son: " + max);
