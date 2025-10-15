//skip at perticular point but for loop run from 1 to 10
for (let index = 0; index <=10; index++) {
    if(index==6) continue;
console.log(index);
}

//stop at a perticular point
for (let index = 0; index <=10; index++) {
    if(index==5)  break;
console.log(index);
}