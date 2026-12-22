class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     * step1: find the first shortest word of array of str
     * step2: itrate a loop over each array of string
     */
    longestCommonPrefix(strs) {
        if(strs.length===0)return ""
        let prefix=strs[0]
        for(let i=1;i<strs.length;i++){
            while(strs[i].indexOf(prefix)!==0){

             prefix=prefix.substring(0,prefix.length-1)
             if(prefix==="")return ""
            }
        }
        return prefix
    }
}
