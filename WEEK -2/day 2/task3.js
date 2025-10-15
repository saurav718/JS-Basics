let p=["saurav","situ","bittu","ram","siba"]
for(let x=0;x<p.length;x++){
    console.log(p[x]);
       if( p[x].match(/[aeiou]/gi)||0>=3){
        p.pop()
       }
    

}
console.log(p);
