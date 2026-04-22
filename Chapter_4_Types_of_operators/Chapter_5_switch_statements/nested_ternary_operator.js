let status="active";

let msg = status==="active"?"status is active" 
        : status ==="inactive"?"status is inactive" 
        : status ==="banned"?"status is banned"
        :"unknown ststus";
console.log(msg);