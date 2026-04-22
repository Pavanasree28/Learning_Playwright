let score = 65;
if(typeof score!="number"){
    console.log("you are a fool");
    return;
}
if(score<0 || score>100){
    cosole.log("again you are a fool");
    return;
}
if(score>90 && score<100){
    console.log("A");

}
else if(score>90 && score<89) {
    console.log("B");

}
else if(score>70 && score<79){
    console.log("c");
}
else if(score>60 && score<69){
    console.log("D");
}
else if(score>0 && score<59){
    console.log("F");
}
else{
    console.log(failed);
}


for (let n=1; n<=100; n++) {
    if(n%3===0 && n%5===0){
        console.log("FizzBuzz");
    }
    else if(n%3===0){
        console.log("Fizz");
    }
    else if(n%5===0){
        console.log("Buzz");
    }
    else{
        console.log(n);
    }

}