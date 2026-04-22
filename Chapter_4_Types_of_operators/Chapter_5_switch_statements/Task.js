let side1 = 10;
let side2 = 20;
let side3 = 20;

if ((side1===side2)&&(side2 === side3)&&(side3===side1)){
    console.log("all sides are equal");
}
else if((side1===side2)&&(side2!=side3) || (side2===side3)&&(side3!=side1) || (side3===side1)&&(side1!=side2) ){
    console.log("Isoscelos Traingle");
}
else {
    console.log("scalene traingle")

}



