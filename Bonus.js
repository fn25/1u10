function determineWinnerOfFight(map){
    let men=0
    let wife=0
    for(let [round,hisob] of map){
        if(hisob.me>hisob.spouse){
            men ++
        }else if(hisob.me<hisob.spouse){
            wife++
        }
    }
    if(men>wife){
        console.log("Kun qahramoni uzim")
    }else if(wife>men){
        console.log("Powet berilgan er:Xotin ovqat qilib idishlarni yuvib quydm.")
    }else{
        console.log("Hech kim")
    }
}
let map1 = new Map([
	["round1", { me: 10, spouse: 5, }],
	["round2", { me: 5, spouse: 20, }],
	["round3", { me: 10, spouse: 10, }],

])

let map2 = new Map([
	["round1", { me: 40, spouse: 5, }],
	["round2", { me: 9, spouse: 10, }],
	["round3", { me: 9, spouse: 10, }],
])

determineWinnerOfFight(map1) // ➞ "HECH KIM!"
determineWinnerOfFight(map2) // ➞ "TURMUSH O'RTOG'IM!"