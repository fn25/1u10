function task4(setter,n){
    const ls=Array.from(countries)
    let qush=[]
    for(let obj of ls){
        for(let x in obj){
            qush.push([x,obj[x]])
        }
    }
    qush.sort((a,b) => b[1]-a[1])
    const qidir=qush.slice(0,n)
    return qidir.map(([lang,count]) =>({[lang]:count}))

}
  let countries = new Set([
     { Russian: 9 },
     { English: 91 },
     { French: 45 },
     { Spanish: 24 },
     { Portuguese: 9 },
     { Dutch: 8 },
     { German: 7 },
     { Arabic: 25 },
     { Chinese: 5 },
     { Swahili: 4 },
     { Serbian: 4 }
   ])
console.log(task4(countries, 3))
