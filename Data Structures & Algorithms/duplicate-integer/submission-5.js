class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
            const set=new Set()
        for(let ele of nums){
            if(set.has(ele)){
                console.log('@@@')
return true
            }
            set.add(ele)
        }
        return false
    }
}
