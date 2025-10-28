// //array methods
// let arr=[48,12,66,68,1]

// //print even index elements of array
// for(let i=0;i<arr.length;i+=2){
//     console.log(arr[i]);
    
// }

// //linear search
// // let x=[1,5,2,45,57,99,101,46]
// // let t=101
// // for(let i=0;i<x.length;i++){  
// //     if(x[i]===t){
// //         console.log("found at index "+i);
// //         break;
// //     }    
// //     else{
// //         console.log("not found");
        
// //     }  
// //     console.log("finished");
    
// // }

// let y=[56,3,4,56,78,2,3,4,58,3,99,98,93,100,101,102]

// //seraching using function
// function search(arr,t){
//     for(let i=0;i<arr.length;i++){  
//         if(arr[i]===t){
//             console.log("found at index "+i);
//             break;
//         }     
//         else{
//             continue;
//         }
//     }
// }
// search(y,99)

//find the largest
const arr = [2,34,24,5,6,74,89,90,333,287,9897,87790];
// function largest(arr){
//     let largestValue=arr[0]
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>largestValue){
//             largestValue=arr[i]
//         }
//     }
//     console.log(`The Largest valur between the array :-${largestValue}`);
    
// }
// largest(arr)

// //finding the smallest
// function smallest(arr){
//     let min=arr[0]
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]<min){
//             min=arr[i]
//         }
//     }
//     console.log(`The Largest valur between the array :-
        
//         ${min}`);
    
// }
// smallest(arr)


//second largest using function
// function secondlargest(a){
    
//     let largestValue=arr[0]
//     for(let i=0;i<arr.length;i++){
//         if(arr[i]>largestValue){
//             largestValue=arr[i]
//         }
//     }
//     let sl=0
//     for( let j=0;j<arr.length;j++){
//            if(largestValue>arr[j]){
//             sl=arr[j]
//            }   
//         }  
//         console.log(sl);
         
// }
// secondlargest(arr)



//sorting the array
// function sort(arr){
//     for(let i=0;i<arr.length;i++){
//         for(let j=i+1;j<arr.length;j++){
//             if(arr[i]>arr[j]){
//                 let temp=arr[i]
//                 arr[i]=arr[j]
//                 arr[j]=temp
        
//             }
//         }
//     }
//     console.log(arr);
    
// }
// sort(arr)

// reverse array

// function rev(arr){
//     let reverse=[]
//     for(let i=arr.length-1;i>=0;i--){
//         reverse.push(arr[i])
//     }
//     console.log(reverse);
    
// }
// rev(arr)


//finding the majority element
function majore(arr){
    for(let i=0;i<=arr.length;i++){
        for(let j=i+1;j<=arr.length;j++){
            if(arr[i]==arr[j]){
                var ans=[];
                ans.push(arr[i])
            }    
        }    
    }
    console.log(ans);
}
majore(arr)