//Array method
const a={
    Name:"saurav",
    plc:"Ath"
}
const b={
    Name:"rupak",
    plc:"puri"
}
const c={
    Name:"bittu",
    plc:"kndp"
}

const d=[a,b,c,"h1",13,45,"good morning"]
console.log(d);

//delete last 4 element
for(let i=d.length;i>4;i--){
d.pop()
}

// d.pop()
// d.pop()
// d.pop()

console.log(d);

//remove 3 elemennt from first
for(let i=0;i<3;i++){
d.shift()
}

// d.shift()
// d.shift()
// d.shift()

console.log(d);