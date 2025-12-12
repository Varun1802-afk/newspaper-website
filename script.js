const button1 = document.getElementsByClassName("btn")[0];
button1.addEventListener("click",()=>{
    window.open('signup.html', '_self');
})
gsap.from(".main-heading ,.sub-heading,.btn",{
        y:"100",
        opacity: 0,
        duration:1,
        stagger:0.5
    })
var count = 0;
const nav = document.getElementById("navBtn");
nav.addEventListener("click",()=>{
    console.log(count);
    
    if(count == 0){
        gsap.to(".nav-container",{
            x:"1px",
            duration:1
        })
        gsap.from(".items",{
            opacity:0,
            y:100,
            duration:1,
            stagger:0.4
        })
        count=1;
    }else{
        gsap.to(".nav-container",{
            x:"-20vw",
            duration:1
        })
        count=0;
    }
})
const url = ["index.html","reader.html","login.html"]
const arr = document.getElementsByClassName("items");
for (let i = 0; i < arr.length; i++) {
    const element = arr[i];
    element.addEventListener("click",()=>{
        window.open(url[i],'_self');
    })
    
}
    
    
