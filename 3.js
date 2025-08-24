function task3(set){
    let res=[]
    let IT_sum=0
    let HR_sum=0
    let cnt_IT=0
    let cnt_HR=0
    for(let emp of set){
        if(emp.department==="IT"){
            cnt_IT ++
            IT_sum +=emp["salary"]
        }
        if(emp.department=="HR"){
            cnt_HR++
            HR_sum +=emp["salary"]
        }

    }
    if((IT_sum/cnt_IT)>(HR_sum/cnt_HR)){
        res=[{department:"IT",average: (IT_sum/cnt_IT).toFixed(2)}]
    }else{
        res=[{department:"HR",average: (HR_sum/cnt_HR).toFixed(2)}]
    }
    console.log(res)
}
const employees = new Set([
  { name: "John", salary: 50000, department: "IT" },
  { name: "Jane", salary: 60000, department: "HR" },
  { name: "Bob", salary: 55000, department: "IT" },
  { name: "Sophie", salary: 75000, department: "HR" },
  { name: "Mike", salary: 65000, department: "IT" },
  { name: "Emily", salary: 80000, department: "HR" },
  { name: "David", salary: 70000, department: "IT" },
])
task3(employees)