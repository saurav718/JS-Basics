const x=[]
for(let i=49;i<=99;i+=2){
    x.push(i);
}
console.log(x);

//find vowels in a string
const d=[];
function check(v){
    return d.push(v.match(/[aeiou]/gi)||0);
}
check("saurav")
console.log(d);
