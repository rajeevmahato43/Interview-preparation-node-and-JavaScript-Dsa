// Linear search algorithm implementation in JavaScript
/**
 * Linear search algorithm, Searches for a target value in an array by checking each element sequentially.
 * @param {Array} arr - The array to search through.
 * @param {*} target - The value to search for.
 * @returns {number} - The index of the target value if found, otherwise -1.
 */
function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            return i;
        }
    }
    return -1;
}

// Bubble sort algorithm implementation in JavaScript
/**
 * Bubble sort algorithm, Sorts an array by repeatedly swapping adjacent elements if they are in the wrong order.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
function bubbleSort(arr) {
    let n = arr.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    return arr;
}

// Binary search algorithm implementation in JavaScript
/**
 * Binary search algorithm, Searches for a target value in a sorted array by repeatedly dividing the search interval in half.
 * @param {Array} arr - The sorted array to search through.
 * @param {*} target - The value to search for.
 * @returns {number} - The index of the target value if found, otherwise -1.
 */
function binarySearch(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return mid; // Target found
        } else if (arr[mid] < target) {
            left = mid + 1; // Search in the right half
        } else {
            right = mid - 1; // Search in the left half
        }
    }
    return -1; // Target not found
}

// Insertion sort algorithm implementation in JavaScript
/**
 * Insertion sort algorithm, Sorts an array by building a sorted portion one element at a time.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
    return arr;
}

// Selection sort algorithm implementation in JavaScript
/**
 * Selection sort algorithm, Sorts an array by repeatedly finding the minimum element from the unsorted portion and moving it to the sorted portion.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
function selectionSort(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        let minIndex = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
    }
    return arr;
}

// Merge sort algorithm implementation in JavaScript
/**
 * Merge sort algorithm, Sorts an array by dividing it into halves, sorting each half, and merging the sorted halves.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
function mergeSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    let mid = Math.floor(arr.length / 2);
    let left = mergeSort(arr.slice(0, mid));
    let right = mergeSort(arr.slice(mid));
    return merge(left, right);
}

function merge(left, right) {
    let merged = [];
    let i = 0;
    let j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            merged.push(left[i]);
            i++;
        } else {
            merged.push(right[j]);
            j++;
        }
    }
    return merged.concat(left.slice(i)).concat(right.slice(j));
}

// Quick sort algorithm implementation in JavaScript
/**
 * Quick sort algorithm, Sorts an array by selecting a 'pivot' element and partitioning the other elements into two sub-arrays according to whether they are less than or greater than the pivot.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
function quickSort(arr) {
    if (arr.length <= 1) {
        return arr;
    }
    let pivot = arr[Math.floor(arr.length / 2)];
    let left = [];
    let right = [];
    let equal = [];
    for (let element of arr) {
        if (element < pivot) {
            left.push(element);
        } else if (element > pivot) {
            right.push(element);
        } else {
            equal.push(element);
        }
    }
    return [...quickSort(left), ...equal, ...quickSort(right)];
}

// Heap sort algorithm implementation in JavaScript
/**
 * Heap sort algorithm, Sorts an array by first building a max heap and then repeatedly extracting the maximum element from the heap and rebuilding the heap.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
// To heapify a subtree rooted with node i
function heapify(arr, n, i) {
    // Initialize largest as root
    let largest = i;
    // left index = 2*i + 1
    let l = 2 * i + 1;
    // right index = 2*i + 2
    let r = 2 * i + 2;
    // If left child is larger than root
    if (l < n && arr[l] > arr[largest])
        largest = l;

    // If right child is larger than largest so far
    if (r < n && arr[r] > arr[largest])
        largest = r;

    // If largest is not root
    if (largest != i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];

        // Recursively heapify the affected sub-tree
        heapify(arr, n, largest);
    }
}

// Main function to do heap sort
function heapSort(arr) {
    let n = arr.length;

    // Build heap (rearrange vector)
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--)
        heapify(arr, n, i);

    // One by one extract an element from heap
    for (let i = n - 1; i > 0; i--) {

        // Move current root to end
        [arr[0], arr[i]] = [arr[i], arr[0]];

        // Call max heapify on the reduced heap
        heapify(arr, i, 0);
    }
}


// Radix sort algorithm implementation in JavaScript
/**
 * Radix sort algorithm, Sorts an array of integers by processing individual digits.
 * @param {Array} arr - The array to be sorted.
 * @returns {Array} - The sorted array.
 */
function getMax(arr) {  

}
     

// Bucket sort algorithm implementation in JavaScript
/**
 * Bucket sort algorithm, Sorts an array by distributing the elements into a number of buckets, sorting each bucket individually, and then concatenating the sorted buckets.
 * @param {Array} arr - The array to be sorted.
 * @param {number} bucketSize - The maximum number of elements each bucket can hold.
 * @returns {Array} - The sorted array.
 */
function bucketSort(arr, bucketSize = 5) {
    if (arr.length === 0) {
        return arr;
    }
}
// Counting sort algorithm implementation in JavaScript
// Shell sort algorithm implementation in JavaScript
// Comb sort algorithm implementation in JavaScript
// Gnome sort algorithm implementation in JavaScript
// Cocktail sort algorithm implementation in JavaScript
// Tim sort algorithm implementation in JavaScript
// Pigeonhole sort algorithm implementation in JavaScript
// Cycle sort algorithm implementation in JavaScript
// Bitonic sort algorithm implementation in JavaScript
// Pancake sort algorithm implementation in JavaScript
// Strand sort algorithm implementation in JavaScript
// Sleep sort algorithm implementation in JavaScript
// Bogo sort algorithm implementation in JavaScript
// Stooge sort algorithm implementation in JavaScript
// Flash sort algorithm implementation in JavaScript
// Library sort algorithm implementation in JavaScript
// Tournament sort algorithm implementation in JavaScript
// Patience sort algorithm implementation in JavaScript
// Bead sort algorithm implementation in JavaScript
// Odd-even sort algorithm implementation in JavaScript
