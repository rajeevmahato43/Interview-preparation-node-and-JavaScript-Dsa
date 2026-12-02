// find fibonacci number
function findFib(n) {
    if (n <= 1) return n;
    return findFib(n - 1) + findFib(n - 2);
}   

console.log(findFib(5)); // Output: 5

// print fibonacci series
function printFibSeries(n) {
    let fibSeries = []; 
    for (let i = 0; i < n; i++) {
        fibSeries.push(findFib(i));
    }
    return fibSeries;
}

console.log(printFibSeries(5)); // Output: [0, 1, 1, 2, 3]

function findFibonacci(n,a=0,b=1) {
    if (n === 0) return a;
    if (n === 1) return b;
    return findFibonacci(n - 1, b, a + b);
}

console.log(findFibonacci(5)); // Output: 5

// find fibonacci series using recursion
function printFibonacciSeries(n, a = 0, b = 1, series = []) {
    if (n === 0) return series;
    series.push(a);
    return printFibonacciSeries(n - 1, b, a + b, series);
}
console.log(printFibonacciSeries(5)); // Output: [0, 1, 1, 2, 3]
