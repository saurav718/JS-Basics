function call(){
    let cnt=0;
    return function(){
    console.log(`function called ${cnt} times`);
    }
}
call();
call();
call();