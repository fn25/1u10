function task1(input){
    let text=input.split(" ")
    let res=""
    for(let matn of text ){
        if(matn.length<=2){
            res +=matn
            res +=" "
        }else{

              let str=matn[0]
                let cnt=0;
                let n=matn.length-1
                for(let i=1; i<=n-1; i++){
                    cnt++
                }
                str +=cnt
                str +=matn[n]
                res +=str
                res+=" "
            }
        }
         console.log(res)   

}
task1("Toshkent")
task1("Nodejs")
const input = "Every developer likes to mix kubernetes and javascript";
task1(input)