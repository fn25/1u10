function afterNYears(dict,n){
    const map=new Map()
    for(const x  in dict){
        map.set(x,dict[x]+n)
    }
    return map
}
console.log(afterNYears({
  "Joel" : 32,
  "Fred" : 44,
  "Reginald" : 65,
  "Susan" : 33,
  "Julian" : 13
}, 1));
console.log(afterNYears({
  "Baby" : 2,
  "Child" : 8,
  "Teenager" : 15,
  "Adult" : 25,
  "Elderly" : 71
}, 19));
console.log(afterNYears({
  "Genie" : 1000,
  "Joe" : 40
}, 5));
