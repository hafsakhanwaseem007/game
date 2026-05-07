// let para=document.querySelectorAll(".para");
// for (let p of para) {
//     p.style.color="pink";
// }
// console.log(para);

// let btn=document.querySelector("#btn");
// console.log(btn);
// btn.addEventListener("click",()=>{
//     console.log("hello hafsa");
//     btn.disabled;
// })

// let num=(prompt("enter num"));
// console.log(num);
// if(num%2===0){
//     console.log("even ");
// }
// else{
//     console.log("odd");
// }

// for(let i=1; i<=50; i++){
// if(i%2===0){
//     console.log(i);
// }
// }
// let marks=[80,60,90,70];
// document.write(marks+"<br>");

// let sum=(marks[0]+marks[1]+marks[2]+marks[3]);
// document.write(sum);
// let avg=sum/4 +"<br>";
// document.write(avg);


// function func(a,b){   
// let c=parseInt(prompt("enter"));
// console.log(c);
// }

// func();

// let para=document.querySelector("p");
// para.innerText="hello";
// alert(para);

// function sum(x,y){
// x=parseInt(prompt("enter x-num"));
// y=parseInt(prompt("enter y-num"));
// let c=x+y;
// console.log(c);
// }
// sum();


// function divide(z,x){
// z=parseInt(prompt("enter z-num"));
// x=parseInt(prompt("enter x-num"));
// let y=z/x;
// console.log(y);
// }
// divide();
// let body = document.querySelector("body");
// let btn = document.querySelector("#btn");
// let mode = "light"; 

// btn.addEventListener("click", () => {
//     if (mode === "light") {
//         body.classList.remove("light");
//         body.classList.add("dark");
//         mode = "dark"; // next click will switch back to light
//     } else {
//         body.classList.remove("dark");
//         body.classList.add("light");
//         mode = "light"; // next click will switch back to dark
//     }
//     console.log("Current mode:", mode);
// });


// let body = document.querySelector("body");
//  let btn = document.querySelector("#btn");
//  let mode = "light"; 
// btn.addEventListener("click",()=>{
//     if(mode==="light"){
//         body.classList.add("dark");
//           body.classList.remove("light");
//           mode="dark";
//     }
//     else{
//          body.classList.add("light");
//           body.classList.remove("dark");
//           mode="light";
//     }
//      console.log("Current mode:", mode);
// })




// let a=parseInt(prompt("enter 1st num"));
// let b=parseInt(prompt("enter 2nd num"));
// let op=prompt("enter operataion(+,-,*,/)");
// if(op==="+"){console.log(a+b);}
// else if(op==="-"){console.log(a-b);}
// else if(op==="*"){console.log(a*b);}
// else if(op==="/"){console.log(a/b);}
// else{
//     console.log("invalid-operatin");
// }