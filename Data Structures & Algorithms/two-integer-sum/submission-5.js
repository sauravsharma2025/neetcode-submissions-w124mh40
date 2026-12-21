class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const myMap=new Map()
        for(let ele=0;ele<nums.length; ele++ ){
            const complement=target-nums[ele]
            if(myMap.has(complement))return [myMap.get(complement),ele]
        myMap.set(nums[ele],ele)
        }
    }
}
