class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    removeDuplicates(nums) {
        let k=1
        if(nums.length===0)return 0
        for(let i=1;i<nums.length;i++){
            if(nums[i]!==nums[k-1]){
                nums[k]=nums[i]
                k++
            }
        }
        return k
    }
}
