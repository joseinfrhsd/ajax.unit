console.log("JavaScript File is Working");

let xhr= new XMLHttpRequest();
xhr.open("GET","data.json");
xhr.onload= function(){
    console.log(xhr.status);
    console.log(xhr.responseText);
}
xhr.onreadystatechange= function(){
    console.log(xhr.readyState);
}
xhr.send();

let dogRequest= new XMLHttpRequest();
dogRequest.open("Get","https://dog.ceo/api/breeds/image/random" );
dogRequest.onload= function(){
    console.log(xhr.status);
    console.log(xhr.responseText);
}
xhr.onreadystatechange= function(){
    console.log(xhr.readyState);
}
dogRequest.send();

//exit ticket 
//1. let xhr= new XMLHttpRequest();
//2. 
