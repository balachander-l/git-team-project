
console.log("Welcome to TechNova Solutions");
document.addEventListener("DOMContentLoaded",()=>{
  const y=document.getElementById("year");
  if(y){y.textContent=new Date().getFullYear();}
});
