function nameScore(matn){
    const scores = new Map([
	["A", 100],
	["B", 14],
	["C", 9],
	["D", 28],
	["E", 145],
	["F", 12],
	["G", 3],
	["H", 10],
	["I", 200],
	["J", 100],
	["K", 114],
	["L", 100],
	["M", 25],
	["N", 450],
	["O", 80],
	["P", 2],
	["Q", 12],
	["R", 400],
	["S", 113],
	["T", 405],
	["U", 11],
	["V", 10],
	["W", 10],
	["X", 3],
	["Y", 210],
	["Z", 23],
])
let sum=0
 for(let harf of matn.toUpperCase()){
    sum +=scores.get(harf)  || 0
 }
 if(sum<=60){
    console.log("NOT TOO GOOD")
    return
 }else if(sum>=61 && sum<=300){
    console.log("PRETTY GOOD")
 }else if(sum>=301 && sum<=599){
    console.log("VERY GOOD")
    return
 }else if(sum>=600){
    console.log("THE BEST")
    return 
 }else{
    return "MATN BUSH"
 }
}
nameScore("MUBASHIR") 

nameScore("YOU")

nameScore("MATT") 

nameScore("PUBG") 

nameScore("$%GT")
