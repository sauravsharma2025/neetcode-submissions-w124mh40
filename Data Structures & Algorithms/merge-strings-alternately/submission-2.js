class Solution {
    /**
     * @param {string} word1
     * @param {string} word2
     * @return {string}
     */
    mergeAlternately(word1, word2) {
        let merged=""
        let i=0
        //Find largest string
       while(i<word1.length || i<word2.length){
        if(i<word1.length){
            merged+=word1[i]
        }
        if(i<word2.length){
            merged+=word2[i]
        }
        i++
       }
       return merged
    }
}
