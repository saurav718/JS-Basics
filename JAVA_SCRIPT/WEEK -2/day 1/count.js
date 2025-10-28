// function check(str){
//     for(let i=0;i<=str.length;i++){
//         if(i=="a"||i=="i"||i=="o"||i=="u"||i=="e"){
//             let count=0;
//             count+=1;  
//         }
//     }
// }
// console.log(check("aeious"))

// function check(str){
// return str.match(/[aeious]/gi).length || 0
// }



let v=`Nit
chandaka
khordha
bbsr
`
console.log(v);

//adding objects using spread operator

let obj={
    a:"1",
    b:"2"
}

let obj2={
    c:"2",
    d:"3"
}

let obj3={
    d:"3",
    e:"4"
}

let obj4=[{...obj,...obj2,...obj3,e:"5"}]
console.log(obj4);


//function to print name in uppercase
 name = (nm)=>console.log(`Hello ${nm.toUpperCase()}....`);
name("Saurav")