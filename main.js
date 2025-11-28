function solve(N,K,Hubs){

    let total = 0;

    for(let i=0 ; i<N-1 ; i++){
        for(let j=i+1 ; j<N ; j++){
            total += Math.max(Hubs[i],Hubs[j]);
        }
    }
    return total
}

let Hubs = [1,4,7];
let N = 3;
let K = 2;

let result = solve(N,K,Hubs);
console.log(result);