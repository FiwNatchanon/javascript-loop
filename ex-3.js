// Exercise #3: Find a Minimum Score
let scores = [100, 20, 3, 1000];
let minScore;
// Start coding here
minScore = scores[0];
for (let num = 0; num < scores.length; num++ ){
    if (scores[num] < minScore){
        minScore = scores[num];
    }
}
console.log(minScore);
