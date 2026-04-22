let max_attempts = 5;
let attempts = 1;
let success = false;
do{
    if(Math.random()>0.6){
        console.log(`Attempt ${attempts}: ✅ SUCCESS (Response 200 OK) API call PASSED after ${attempts} attempt(s).`);
        success =  true;
    }
    else{
        console.log(`Attempt ${attempts}: ❌ FAILED (Timeout/Error)`);
    }
    attempts++;
}
while(!success && attempts <= max_attempts){
    if(success){
        console.log("200 msg");
    }
    else{
        console.log("failure");
    }

}