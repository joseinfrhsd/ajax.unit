//TASK 1 
let profileRequest= new XMLHttpRequest();
profileRequest.open("GET", "profile.json");
profileRequest.onload = function(){
    let profile = JSON.parse(profileRequest.responseText);
    console.log("Name: " + profile.name);
    console.log(`Grade : ${profile.grade}`);
    console.log("isSenior:" + profile.isSenior);
    console.log(`favoriteFoods: ${profile.favoriteFoods[1]}`);
    console.log("favoriteFoods:" + profile.favoriteFoods.length)
};
profileRequest.send();

//TASK 2 
let playlist = new XMLHttpRequest();
playlist.open("GET", "playlist.json");
playlistRequest.onload = function(){
    let playlist = JSON.parse(playlistRequest.responseText);
    console.log(playlist.length);
};
playlistRequest.send();