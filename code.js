let share=document.querySelector(".share");
let share2=document.querySelectorAll(".share")[1];
let img=share.querySelector("path");
let img2=share2.querySelector("path");
let author=document.querySelector(".author");
let author2=document.querySelector(".author2");
let w=document.querySelector(".card");
let ww=window.getComputedStyle(w);
let flag=false;
function change(){
    if(ww.width <= "480px"){
        author.style.visibility="hidden";
        author2.style.visibility="visible";
        img2.setAttribute("fill","white");
    }
    else{
        if(author2.style.visibility==="hidden"){
            author2.style.visibility="visible";
            img.setAttribute("fill","white");
            share.style.backgroundColor="hsl(217, 19%, 35%)";
            flag=true;
        }
        else{
            author2.style.visibility="hidden";
            img.setAttribute("fill","#6E8098");
            share.style.backgroundColor="hsl(210, 46%, 95%)";
        }
    }
}
function change2(){
    if(ww.width <= "480px"){
        author.style.visibility="visible";
        author2.style.visibility="hidden";
    }
    else{
        author2.style.visibility="hidden";
    }
}
share.addEventListener('click',change);
share2.addEventListener('click',change2);

window.addEventListener("resize",()=>{
    if(window.innerWidth>720 && author.style.visibility==="hidden"){
        author.style.visibility="visible";
        author2.style.visibility="hidden";
    }
    else if(window.innerWidth<=720 && author2.style.visibility==="visible" && flag===true){
        author2.style.visibility="hidden";
        img.setAttribute("fill","#6E8098");
        share.style.backgroundColor="hsl(210, 46%, 95%)";
        flag=false;
    }
});
