function Average(arr){
    sum=0;
    let ans;
    for(let i; i<=arr.length; i++){
        sum=sum+arr[i];
    }
    
    return sum/arr.length;
}
console.log(Average[1,2,3])