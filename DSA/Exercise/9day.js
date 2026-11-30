/* Longest Substring Without Repeating Characters

Given a string s, find the length of its longest group of neighboring characters with no repeats.

Input: s = "abcabcbb" -> Output: 3 (The group "abc" has length 3.)
Input: s = "bbbbb" -> Output: 1
Input: s = "pwwkew" -> Output: 3 (The group "wke" has length 3.)
Input limits: 0 to 50,000 English letters, digits, symbols, or spaces.
*/

function lengthOfLongestSubstring(s) {
    let seen=new Set();
    let left=0,max=0;
     
    for(let i=0;i<s.length;i++){
        if(seen.has(s[i])){
            left++
        }else{
            seen.add(s[i])
            max=Math.max(max,i-left)
        }
    }
return max

}


// Example runs
console.log(lengthOfLongestSubstring("abcbdaa")); // 3
console.log(lengthOfLongestSubstring("bbbbb"));    // 1
console.log(lengthOfLongestSubstring("pwwkew"));   // 3
console.log(lengthOfLongestSubstring(""));

