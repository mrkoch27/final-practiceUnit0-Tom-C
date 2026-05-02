
// Unit Final Practice
// User would access player or team page, and interact with various links and pages. 
// Links and pages would be total team performance based on pitching, fielding, and hitting.
// Player profiles that would user would interact with, would show game logs and box scores.
// Player profiles will show total individual stats, as well as access to team stats.
// User would be capable of opening team page, and access team performance for current and past years.
// User would be able to access prior year perofrmance, along with coach and player profile.//

//Code Example (Building & Using Arrays Lessons & Working with Loops Lesson)

let oakRidgeRunsScored = [
    [0, 10, 0, 3, 2, 15, 3],
    [4, 2, 18, 11, 0, 1, 11, 1, 2],
    ];
let oakRidgeRunsAgainst = [
    [18, 1, 2, 2, 3, 10, 5],
    [2, 5, 1, 4, 2, 11, 1, 13, 9],
];
//Building and Using Array Lessons ^
console.log(oakRidgeRunsScored);
console.log(oakRidgeRunsAgainst);

let oakRidgeTotalRuns = 0;
for (let i = 0; i < oakRidgeRunsScored.length; i++){
    for (let j = 0; j < oakRidgeRunsScored[i].length; j++){
        oakRidgeTotalRuns += oakRidgeRunsScored[i][j]
    }
}
let oakRidgeTotalGames = 0;
for (let i = 0; i < oakRidgeRunsScored.length; i++){
    oakRidgeTotalGames += oakRidgeRunsScored[i].length;
}
let oakRidgeTotalRunsAgainst = 0;
for (let i = 0; i < oakRidgeRunsAgainst.length; i++){
    for (let j = 0; j < oakRidgeRunsAgainst[i].length; j++){
        oakRidgeTotalRunsAgainst += oakRidgeRunsAgainst[i][j]
    }
}
//Working with Loops Lesson ^
let oakRidgeRunsPerGame = oakRidgeTotalRuns / oakRidgeTotalGames;
let oakRidgeRunsPerGameAgainst = oakRidgeTotalRunsAgainst / oakRidgeTotalGames;

console.log("Oak Ridge has scored " + oakRidgeTotalRuns + " runs.");
console.log("Oak Ridge has scored " + oakRidgeRunsPerGame + " per game this 2026 MSHSAA season.");
console.log("Oak Ridge has given up " + oakRidgeRunsPerGameAgainst + " per game this 2026 MSHSAA season.");

//Player Example (Building & Using Arrays Lessons, Values, Data Types, and Operations Lesson, and String Characters Together Lesson)

let oakRidgeRoster = [
    ["Carson Ludwig", "Cooper Hahs", "Gage Smither", "Hunter Mason", "Hunter Riggs"],
    ["Isaiah Mills", "Jayden McAlister", "Kade Schilling", "Kaleb Davis", "Kaleb Novak"],
    ["Landon Burnett", "Landon Zoellner", "Noah Engler", "Weston Riggs", "Hayden McFall"]
]
//Building and Using Arrays ^
console.log(oakRidgeRoster);

let carsonLudwig = [
    ["Player Name: Carson Ludwig"],
    ["Class: Junior"],
    ["Number: 24"],
    ["Position: Centerfield"]
]
//Values, Data Types, and Operations & String Characters Together ^
console.log(carsonLudwig);

//Schedule Example (Working with Loops and Control Structures and Logic Lessons)

let oakRidgeWins = [];

for (let i = 0; i < oakRidgeRunsScored.length; i++){
    for (let j = 0; j < Math.min(oakRidgeRunsScored[i].length, oakRidgeRunsAgainst[i].length); j++){
        oakRidgeWins.push(oakRidgeRunsScored[i][j] > oakRidgeRunsAgainst [i][j]);
    }
}
//Workign with Loops^
let numWins = oakRidgeWins.filter(win => win).length;
let numLosses = oakRidgeWins.length - numWins;
let numTies = oakRidgeWins.filter((win, i) => oakRidgeRunsScored.flat().slice(0, oakRidgeWins.length)[i] === oakRidgeRunsAgainst.flat().slice(0, oakRidgeWins.length)[i]).length;
//Control Structures and Logic^
console.log(oakRidgeWins);
console.log(`2026 Record: ${numWins}-${numLosses}`);
