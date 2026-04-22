let x = 401;
switch(x){
    case 200:
        console.log("status code: 200 result: PASS - OK: Request successful");
        break;
    case 201:
        console.log("status code: 201 result: PASS - Created: Resource created successfully");
        break;
    case 301:
        console.log("status code: 301 result: WARNING - Moved Permanently: URL has changed");
        break;
    case 400:
        console.log("status code: 400 result: FAIL - Bad Request: Check request payload");
        break;
    case 401:
        console.log("status code: 401 result: PASS - FAIL - Unauthorized: Check auth token");
        break;
    case 403:
        console.log("status code: 403 result: FAIL - Forbidden: Insufficient permissions");
        break;
    default:
        console.log("UNKNOWN - Unhandled status code")
        break;
    

}
