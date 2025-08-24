function fibon(n){
    let f1=0
    let f2=1
    let f=0
    for(let i=1; i<n; i++){
        f=f1+f2
        f1=f2
        f2=f
    }
    return f
}
console.log(fibon(3))
console.log(fibon(4))