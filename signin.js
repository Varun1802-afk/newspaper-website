const form = document.getElementById("signupForm");
form.addEventListener("submit",(e)=>{
    e.preventDefault();
    const name = form.elements.fullname.value.trim();
    const email = form.elements.email.value.trim();
    const password = form.elements.password.value.trim();
    const type = form.elements.type.value.trim();
    const error = document.getElementsByClassName("error");
    var isValid = true;
    if (name == "") {
        error[0].innerHTML="Enter name";
        isValid = false;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(email==""){
        error[1].innerHTML="Enter email";
        isValid=false;
    }
    else if(!emailPattern.test(email)){
        error[1].innerHTML="Invalid email";
        isValid = false;
    }
    if(password.length<6){
        error[2].innerHTML="Password is short";
        isValid = false;
    }
    
    if(isValid){
        const obj={
            name,email,password,type
        }
        formSubmit(obj);
    }
})

function formSubmit(userData){
    let savedData = JSON.parse(localStorage.getItem("user"))||[];
    const userExsist = savedData.find(
        user=>user.email == userData.email && user.name == userData.name
    );
    if(userExsist){
        alert("user exsist");
    }else{
        savedData.push(userData);
        localStorage.setItem("user",JSON.stringify(savedData));
        alert("user added");
    }
    
    form.reset();
}
