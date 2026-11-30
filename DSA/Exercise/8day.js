/* Maximum Average Subarray
Given an integer array nums and a number k, find the largest average among all groups of k neighboring values.

Input: nums = [1, 12, -5, -6, 50, 3], k = 4 -> Output: 12.75 (The group [12, -5, -6, 50] has sum 51 and average 12.75.)
Input: nums = [5], k = 1 -> Output: 5
Input: nums = [-1], k = 1 -> Output: -1
Input limits: 1 to 100,000 values. k is between 1 and the array length. Each value is between -10,000 and 10,000.
*/
function findMaxAverage(arr,k){

    let windowsCount=0
    for(let i=0;i<k;i++){
        windowsCount+=arr[i]
    }
    maxCount=windowsCount

    for(let j=k;j<arr.length;j++){
         windowsCount+= arr[j]-arr[j-k]
        if(windowsCount>maxCount){
            maxCount=windowsCount

        }

    }

    return maxCount/k;

}

//console.log(findMaxAverage([1, 12, -5, -6, 50, 3],4))

/* Find All Anagrams in a String

Given strings s and p, return all starting indices of substrings in s that are anagrams of p.

An anagram is a word formed by rearranging the letters of another word, using all original letters exactly once.

Input: s = "cbaebabacd", p = "abc" 
Output: [0, 6] (Substrings "cba" at index 0 and "bac" at index 6 use the exact same letters as "abc".)
Input: s = "abab", p = "ab" 
Output: [0, 1, 2]
Input: s = "hello", p = "world" 
Output: []
Input limits: 1 to 30,000 lowercase English letters in each string.

*/

function findAnagram(s, p){
    const pCount=new Array(26).fill(0)
    const sCount=new Array(26).fill(0)
    let result=[]
    const pLength=p.length

    for(let i=0; i<p.length;i++){
        pCount[p.charCodeAt(i)-97]++
        sCount[s.charCodeAt(i)-97]++
    }
    if(isEqualArr(sCount,pCount)){
        result.push(0)
    }

    for(let j=pLength;j<s.length;j++){
        sCount[s.charCodeAt(j-pLength)-97]--
        sCount[s.charCodeAt(j)-97]++
        if(isEqualArr(sCount,pCount)){
            result.push(j-pLength+1)
        }

    }

    function isEqualArr(s,p){
        for(let i=0; i<26;i++){
            if(s[i]!=p[i]){
                return false
            }
        }
        return true

    }

    return result;
}

console.log(findAnagram("hello", "world"))
