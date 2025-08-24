function let1(son){
    let f1=1;
    let f2=2;
    let f=0;
    if(son<=2) return son
    
    for(let i=3; i<=son; i++){
        f=f2+f1;
        f1=f2
        f2=f
        
    }
    return f
}
let son=prompt("son> ")
console.log(let1(+son))

