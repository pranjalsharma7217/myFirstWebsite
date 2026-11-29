 //build a simple pass / fail character based on a marks input 
//let marks = 99;
//(marks>=33) ? console.log("Pass") : console.log("Fail");

//for(let i=0; i<10; i++){
  //  console.log(i);
//}
//square of 1 is :1
//let num = 1;
//console.log("Square of " + num + " is : " + (num * num));
//if(num%2==0){
  //  console.log(num + " is even");
//}
//for(let i=1; i<=10; i++){
    //let line=" ";
    //for(let j=1; j<=5; j++){
     //   line+=j
   // }
  //  console.log(line);
//}
//for(let i = 1; i <= 8; i++) {
    //let row = "";
//
    //for(let j = 1; j <= 5; j++) {
    //    row += "*";
  //  }
//
  //  console.log(row);
//}
for(let i = 1; i <= 8; i++) {
    let row = "";

    for(let j = 1; j <= i; j++) {
        row += "*";
    }

    console.log(row);
}
