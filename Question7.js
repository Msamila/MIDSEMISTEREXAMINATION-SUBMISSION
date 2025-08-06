const greet= 'Tumbuka';

if(greet==='Yao'){
    console.log("Muli Uli")
}else if(greet==='Tumbuka'){
        console.log("muli uli")
}else if(greet==='chichewa'){
        console.log("muli bwanj")
}else{
        console.log("Your language is undefined")

}
//the code below is a switch sttement
switch (greet) {
    case "chichewa":
        console.log("Muli bwanj");
        break;
    case "Tumbuka":
        console.log("Muli uli");
        break;
    case "Yao":
        console.log("Muli uli");
        break;
    default:
        console.log("That language is undefined in my system");
}

