let p=[19,17,16,14,2222,21]
for(let i=0;i<p.length;i++){
    // console.log(p[0]);
    
  if (p[i] <= 1) {
     console.log(false); 
  }
    
  if (p[i]=== 2) {
     console.log(true)
    }
     var sum=0;
    for (let i = 2; i < Math.sqrt(p[i]); i ++) {
     
    if (p[i]% i === 0) {
       sum++;
       break;    
    }
  }
  if(sum==0&&p[i]!=1){
    console.log("prime");
    
  }else{
    console.log("not prime");
    
  }
}