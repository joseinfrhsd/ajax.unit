//TASK 1 
let profileRequest= new XMLHttpRequest();
profileRequest.open("Get", "profile.json");
profileRequest.onload = function(){
    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name: " + profile.name);
    console.log("Grade "+ profile.grade);
    console.log('Grade : ${profile.grade}');
};
profileRequest.send();