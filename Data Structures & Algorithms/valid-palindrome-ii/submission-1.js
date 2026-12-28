class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalin(left,right,s){
         while(left<right){
            if(s[left].toLowerCase()!==s[right].toLowerCase()){
                return false
            }
            left++
            right--
        }
        return true
    }
    validPalindrome(s) {
        let left=0
        let right=s.length-1
       while(left<right){
        if(s[left].toLowerCase()===s[right].toLowerCase()){
            left++
            right--
        }else{
            return this.isPalin(left+1,right,s) || this.isPalin(left,right-1,s)
        }
       }
       return true
    }
}
