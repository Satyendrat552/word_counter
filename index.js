function wordCounter(){
  const textfield = document.querySelector(".text-field")
const counter  = document.querySelector(".count");
const reset  = document.querySelector(".reset");

 textfield.addEventListener("input",()=>{
   let str = textfield.value;
  let noSpaces = str.replace(/\s/g, "");
   counter.innerHTML = noSpaces.length;
  
 })
 reset.addEventListener("click",()=>{
  textfield.value = ""
  counter.innerHTML = 0;
 })
}
wordCounter()
