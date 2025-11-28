
 
let arr = [10,45,18,9,9,10,45,10]

let set = new Set(); 

for (let i =0 ; i<arr.length; i++)
{ 
    if (set.has(arr[i]))
    { 
        set.delete(arr[i]);
    }
    else { 
        set.add(arr[i]); 
    }
}


let arr = [10,45,18,9,9,10,45,10]

let set = new Set(arr);

console.log(set)


// problem 3  - https://leetcode.com/problems/check-if-the-sentence-is-pangram/

/**
 * @param {string} sentence
 * @return {boolean}
 */
var checkIfPangram = function(sentence) {
    
    let set = new Set(sentence); 

    if(set.size === 26)
    { 
        return true; 
    }
    return false ; 
};


Map Methods : 

set(key, value) - Add or update key-value pairs

get(key) - Retrieve value by key

has(key) - Check if key exists

delete(key) - Remove a key-value pair

clear() - Remove all entries

keys() - Get all keys

values() - Get all values

entries() - Get all key-value pairs

forEach() - Loop through entries
 

 let map = new Map (); 


 for (let [key, value] of map)
 { 
    console.log(key + value )
 }

  // sirf key ko traverse karna he 
 for (let key of map.keys())
 { 
    console.log(key); 
 }

 // sirf values 

 for (let value of map.values())
{ 

    console.log(value); 

}



Problem - 4  store frequency of the charachter 

let arr = [1,2,3,4,2,5,6,7,7,8,7,8,8,9]; 

let map = new Map(); 

for ( let i = 0 ; i<arr.length; i++)
{ 
    if (map.has(arr[i]))
    { 
        map.set(arr[i],map.get(arr[i])+1)
    }
    else  { 
        map.set(arr[i],1);
    }
}

console.log(map);
//map.get(arr[i])  - line key ke basis par value ko dhundti he 



another method - 
let arr = [1,2,3,4,2,5,6,7,7,8,7,8,8,9]; 

let map = new Map(); 

for ( let i = 0 ; i<arr.length; i++)
{ 
    map.set(arr[i],(map.get(arr[i])||0)+1);
}

console.log(map);
//map.get(arr[i])  - line key ke basis par value ko dhundti he 


/


// Problem- sort the people - https://leetcode.com/problems/sort-the-people/description/


Jo appko ans me leke aana he usko hamesha value rakhne ki koshish karo 

sort() bina compare function ke → string sort karta hai.

(a, b) => a - b → ascending numeric sort.

(a, b) => b - a → descending numeric sort.
/**
 * @param {string[]} names
 * @param {number[]} heights
 * @return {string[]}
 */
var sortPeople = function(names, heights) {
    
    let map = new Map(); 

    for (let i =0 ; i<names.length; i++)
    { 
        map.set(heights[i],names[i]) ; 
    }

    heights.sort((a,b)=> b-a)

    // sorting of map is required 

    for (let i = 0 ; i<heights.length ; i++)
    { 
        names[i] = map.get(heights[i])

    }
    return names; 





};

Problem - Two sum - https://leetcode.com/problems/two-sum/description/


1. 2 loop lagane honge 
2. j= 1 se chalu nahi karna he ye dekhna kyu 

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function(nums, target) {
    
    let n = nums.length
    for (let i =0 ;i<n; i++)
    { 
        for (let j = i+1; j<n ; j++)
        { 

             if (nums[i]+nums[j]===target)
        { 
            return [i,j]; 
        }


        }
       
    }
};





