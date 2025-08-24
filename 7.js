function removeEntry(dict,matn){
    const map=new Map()
    for(let i in dict){
        if(i==matn){
            continue
        }
        map.set(i,dict[i])
    }
    console.log(map)
}
removeEntry({ piano: 300, tv: 100, skate: 50 }, "skate") 
removeEntry({ mirror: 500, painting: 1 }, "mirror") 