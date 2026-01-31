/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
let i = 0;
while(i< 30){
    // startingSalary += startingSalary * 0.05;
    startingSalary= startingSalary + startingSalary * 0.05;
    i++;
}
console.log(startingSalary.toFixed(2))

/*
var increaseSalary = (0.05 * experience)
var currentSalary = (increaseSalary + startingSalary)
console.log(currentSalary)

alternative
var increaseSalary = (0.05 + startingSalary)
var currentSalary = (increaseSalary * experience)
console.log(currentSalary)
*/