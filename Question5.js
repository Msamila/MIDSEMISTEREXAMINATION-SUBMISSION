const col= 'red';

if(col==='red'){
    console.log("Stop")
}else if(col==='yellow'){
    console.log("Get ready")
}else if(col==='green'){
    console.log('Go')
}else{
    console.log("Traffic lights does not use such a color")
}
switch (col) {
    case "red":
        console.log("Stop");
        break;
    case "yellow":
        console.log("get readyi");
        break;
    case "green":
        console.log("go");
        break;
    default:
        console.log("Undefined");
}