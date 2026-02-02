// addition
const add = (x:number,y:number) :number => x + y

// substract
function sub(x:number,y:number) : number{
    return x - y
}

// multiply

function mult(x:number,y:number):number {
    return x * y
}

// division

const divi = (x:number,y:number) :number =>{
    if(y==0){
        throw new Error(`can not divided by zero(0)`)
    }
    return x/y
}

// power

const pow = (base:number,exponion:number = 2) =>{
    return Math.pow(base,exponion)
}

const calculater = (operator:string,a:number,b:number) => {
    switch(operator){
        case "+":return add(a,b)
        case "-":return sub(a,b)
        case "*":return mult(a,b)
        case "/":return divi(a,b)
        case "^":return pow(a,b)
    }
}
console.log("Add:",calculater("+",10,10))
console.log("Substract:" , calculater("-",100,50))
console.log("Multiply:" , calculater("*",2,8))
console.log('Power:', calculater("^",3,8))