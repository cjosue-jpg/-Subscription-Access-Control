function control(){
   let paid = document.getElementById("paid").value === "true"
   let plan = document.getElementById("plan").value;

   if (paid) {
        if(plan === "premium"){
            document.getElementById("control").textContent = "You have full access"
        }else{
            document.getElementById("control").textContent = "You have limit access"
        }
   }else{
    document.getElementById("control").textContent = "Your access has been blocked"
   }
}