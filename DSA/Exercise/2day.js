/*Longest Common Prefix - Medium
Write a function to find the longest common prefix string amongst an array of strings. If there is no common prefix, return an empty string "".

Sample Input 1: strs = ["flower", "flow", "flight"] 

Expected Output: "fl"
Sample Input 2: strs = ["dog", "racecar", "car"] 
Expected Output: ""

*/

// To solve this problem, we can use a horizontal scanning approach. We start with the first string as the initial prefix and compare it with each subsequent string in the array. If the current string does not start with the prefix, we reduce the prefix by removing the last character until we find a common prefix or the prefix becomes empty.

function longestCommonPrefix(strs) {
    if (strs.length === 0) return "";   

    let prefix = strs[0]; // Start with the first string as the prefix

    for (let i = 1; i < strs.length; i++) {
        while (strs[i].startsWith(prefix) !== true) {
            prefix = prefix.substring(0, prefix.length - 1); // Reduce the prefix
            if (prefix === "") return ""; // No common prefix
        }
    }
    return prefix; // Return the longest common prefix
}   

console.log(longestCommonPrefix(["flower", "flow", "flight"])); // Output: "fl"
console.log(longestCommonPrefix(["dog", "racecar", "car"])); // Output: ""