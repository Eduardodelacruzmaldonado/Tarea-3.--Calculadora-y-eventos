let op1=document.getElementById("op1")
let iop1
let op2=document.getElementById("op2")
let iop2
let op3=document.getElementById("op3")
let botonMas=document.getElementById("btnsuma")
botonMas.addEventListener("click",()=>{
  getValues();
  console.log(iop1+iop2)
  op3.value=iop1+iop2
})
let botonMenos=document.getElementById("btnresta")
botonMenos.addEventListener("click",()=>{
  getValues()
  console.log(iop1-iop2)
  op3.value=iop1-iop2
})
let botonPor=document.getElementById("btnmulti")
botonPor.addEventListener("click",()=>{
  getValues()
  console.log(iop1*iop2)
  iop3.value=parseInt(op1.value*op2.value)
  op3.value=iop1*iop2
})
function getValues(){
  iop1=parseInt(op1.value)
  iop2=parseInt(op2.value)
  iop3=parseInt(op3.value)
}

