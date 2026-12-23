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
let playlistRequest = new XMLHttpRequest();
playlistRequest.open("GET", "playlist.json");
playlistRequest.onload = function(){
    let playlist = JSON.parse(playlistRequest.responseText);
    console.log("how many songs:" + playlist.length);
    console.log("the first song:" + playlist[0].title);
    console.log("the third song artist:" + playlist[2].artist);
    console.log(`last title: ${playlist [playlist.length-1].title}`);
    console.log("minutes:" + (playlist[0].minutes + playlist[1].minutes));

};
playlistRequest.send();

//TASK 3
let teamRequest = new XMLHttpRequest();
teamRequest.open("GET", "team.json");
teamRequest.onload = function(){
    let team = JSON.parse(teamRequest.responseText);
console.log("Team Name:" + team.teamName);
console.log("coach's years:" + team.coach.yearsCoaching);
console.log("First player name:" + team.players[0].name);
console.log("Third position:" + team.players[2].position);
console.log("coach's name:" + team.coach.name);
console.log("how many players?:" + team.players.length);
console.log("last player number:" + team.players[3].number);
};
teamRequest.send();

//TASK 4 
let menuRequest = new XMLHttpRequest();
menuRequest.open("GET", "menu.json");
menuRequest.onload = function(){
    let menu = JSON.parse(menuRequest.responseText);
    console.log(menuRequest.status);
    console.log("the date:" + menu.date);
    console.log("many items:" + menu.items.length);
    console.log("second item:" + menu.items[1].item);
    console.log("Pizza + salad price:" + (menu.items[0].price + menu.items[2].price) );
};
menuRequest.send();
//eleminated all the console logs marked as an ERROR 

//TASK 5 
let newSong = {
    title: "The Resistance", 
    artist: "drake",
    minutes: 3.5,
    explicit: false
}
console.log(JSON.stringify(newSong));
