/* Remove Duplicates from Sorted Array
Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place so that each unique element appears only once. Keep the relative order of the elements the same. Then return the number of unique elements in nums.

Let k be the count of unique elements. You must change nums so that the first k spots hold the unique numbers in their original order.

Input 1: nums = [1, 1, 2] 
Expected Output: k = 2, nums = [1, 2, _]
Input 2: nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4] 
Expected Output: k = 5, nums = [0, 1, 2, 3, 4, _, _, _, _, _]

*/

function removeDuplicate(arr){
    let slow=0

    for(let i=1;i<arr.length;i++){
            if(arr[slow]!=arr[i]){
                slow++
                arr[slow]=arr[i]
            }
        }
    return slow+1
}
/*const input=[0, 0, 1, 1, 1, 2, 2, 3, 3, 4]
const k=removeDuplicate(input)
  console.log(k,input.slice(0,k))*/

  

/* Sort Colors
  Given an array nums with n objects colored red (0), white (1), or blue (2), sort them in-place so that objects of the same color are adjacent,
  with the colors in the order red, white, and blue.

You must solve this problem without using the library's sort function and in a single pass using O(1) constant extra space.
Input 1: nums = [2, 0, 2, 1, 1, 0] 
Output: [0, 0, 1, 1, 2, 2]
Input 2: nums = [2, 0, 1] 
Output: [0, 1, 2]
Input 3: nums = [0] 
Output: [0]
*/

function colorSort(arr){
 let low=0, mid=0, high=arr.length-1;

 while(mid<high){
  if(arr[mid]<1){
    [arr[low],arr[mid]]=[arr[mid],arr[low]]
    low++
    mid++
  }else if(arr[mid]==1){
    mid++
  }else if(arr[mid]>1){
        [arr[high],arr[mid]]=[arr[mid],arr[high]]
        high--
       // mid++
  }
 }
 return arr;

}

//console.log(colorSort([2, 0, 2, 1, 1, 0] ))

/*Remove Element
Given an integer array nums and a value val, remove every value equal to val. Change nums itself and return how many values remain.

The first k spots must hold values that are not val. Their order may change.

Input: nums = [3, 2, 2, 3], val = 3 -> Output: k = 2, nums = [2, 2, _, _]
Input: nums = [0, 1, 2, 2, 3, 0, 4, 2], val = 2 -> Output: k = 5, nums = [0, 1, 3, 0, 4, _, _, _]
Input limits: nums can have 0 to 100 values. Each value and val are between 0 and 50

*/

function removeElement(val,arr){    // Remove element have few difference from remove duplicate 
let slow=0;
for(let i=0;i<arr.length;i++){
  if(arr[i]!=val){
      arr[slow]=arr[i]
      slow++
  }
}
return slow;
}
/*const input2=[3, 2, 2, 3]
const k=removeElement(3,input2)
console.log(k, input2.slice(0,k))*/

/*  Move Zeroes
Given an integer array, move all zeroes to the end. Keep the other values in the same order. Change the same array and use only a few extra variables.
Input 1: nums = [0, 1, 0, 3, 12] 
Output: [1, 3, 12, 0, 0]
Input 2: nums = [0, 0] 
Output: [0, 0]

*/
function moveZero(nums){
  let slow=0;

  for(let i=0; i<nums.length;i++){
    if(nums[i]!=0){
      [nums[slow],nums[i]]=[nums[i],nums[slow]]
       slow++
    }

  }
return nums;
}

//console.log(moveZero([0, 1, 0, 3, 12] ))

/* Remove Duplicates from Sorted Array II
Given an integer array nums, sorted from smallest to largest, keep each value no more than twice. Keep the same order. Return k, the number of values kept.

Input 1: nums = [1, 1, 1, 2, 2, 3]      slow=2, i=3, [1,1,2,2,2,3], slow=4,i=5  [1,1,2,2,3,2]
Output: 5, nums = [1, 1, 2, 2, 3, _]
Input 2: nums = [0, 0, 1, 1, 1, 1, 2, 3, 3] 
Output: 7, nums = [0, 0, 1, 1, 2, 3, 3, _, _]

Input limits: nums has 1 to 30,000 values. Each value is between -10,000 and 10,000. The values are sorted from smallest to largest.
*/

function removeDuplicate2(arr){
  let slow=0;
  for(let i=1; i<arr.length;i++){
    if(arr[slow]!=arr[i]){
      slow=slow+2;
      arr[slow]=arr[i]

    }
  }
  return slow+1
}
/*let input2=[1, 2, 2, 3,4,4,4,5,5,5,5];
let k=removeDuplicate2( input2)
console.log(k,input2.slice(0,k))*/

/*  Group Values Around a Pivot
Given an integer array and a pivot value, put smaller values first, values equal to the pivot next, and larger values last. Do not sort the array. The order inside each group does not matter.

The pivot is the value used to split the array into groups. nums may be empty.

Input: nums = [9, 12, 3, 7, 12, 5, 12], pivot = 7 
output: [3, 5, 7, 12, 9, 12, 12]
Input: nums = [4, 4, 4], pivot = 4 
Output: [4, 4, 4]
*/

function groupAtPivot(arr, pivot){
  let left=0;
  let mid=0
  let high=arr.length-1
  while(mid<=high){
    if(arr[mid]<pivot){
      [arr[left],arr[mid]]=[arr[mid],arr[left]];
      left++;
      mid++;
    }else if(arr[mid]==pivot){
        mid++;
    }else if(arr[mid]>pivot){
        [arr[high],arr[mid]]=[arr[mid],arr[high]];
        high--;
    }

  }

  return arr;

}

console.log(groupAtPivot([8, 5, 10, 7, 6, 3, 9], 7));
