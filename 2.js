const students = new Set([
  { name: "Alice", scores: [90, 85, 92] },
  { name: "Bob", scores: [75, 80, 85] },
  { name: "Charlie", scores: [90, 95, 85] },
  { name: "Jack", scores: [100, 100, 100] }
]);
function sarala(dict){
    let res=[]
    let max=0;
   for(let el of dict){
        let sum=0
        for(let son of el.scores){
            sum +=son}
        let avg=sum/el.scores.length
        if(max<avg){
            res=[{name:el.name,average:avg}]
            max=avg
        }else if(avg ===max){
            res.push({name: el.name, average: avg})
    }}
    console.log(res)
}
sarala(students)





