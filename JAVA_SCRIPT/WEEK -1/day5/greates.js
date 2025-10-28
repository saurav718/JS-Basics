function greatest(n,m,p){
    if(n>m && n>p){
        console.log("n is greatest");
    }
    if(m>n && m>p){
        console.log("m is greatest");   
    }
    else{
        console.log("p is greatest");
        
    }
}
greatest(10,20,30);


// function outer(name) {
//   this.name = name;
//     console.log(name);
//     console.log(this);
    
    
//   const inner =()=> {
//     console.log(this); 
//     //in arrrow funtion it has not its own 'this' it take the upper case 'this'. it is lexical scope  
//   }

//   inner();
// }

// outer("situ");
