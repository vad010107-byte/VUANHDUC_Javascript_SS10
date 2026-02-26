const player ={
    name: "De Bruyne ",
    position: "Midfielder",
    goal: 8,
    assist: 25,
    matchesplayed: 35,
    };
function addPerformanceScore(player) {
  let performance = (player.goals + player.assists) / player.matchesPlayed;
    performance = parseFloat(performance.toFixed(2));
 player.performancePerMatch = performance;
   player.isKeyPlayer = performance >= 1.0;
     console.log("Thông tin cầu thủ sau khi cập nhật:");
   console.log(player);
}
addPerformanceScore(player);