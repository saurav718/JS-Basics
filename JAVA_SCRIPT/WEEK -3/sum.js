let a=[12,2,3,4,5,6,7,2,454,566,345,8997,23,45,67,89,90];
var sum =0
for(let i=0;i<a.length;i++){
    sum =sum +a[i];
}
console.log(sum);


//recursion
arraysum=(arr,index=0)=>{
    if(index>=arr.length){
        return 0;
    }
    return arr[index]+arraysum(arr,index+1)
}

console.log(arraysum([1,8,5,9,3,8,4,7,2,3,4,5]));