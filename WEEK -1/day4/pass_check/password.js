function password(pass){
let p
let user=123;
var iscor=false;
do{
    p=prompt("enter the text")
    if(p==user){
        console.log("matched");
        iscor=true;
        break
        
    }
    else{
        console.log("Unmatched"); 
        iscor=false;
        
    }

}while(!iscor)
}
password()