class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    singleNumber(nums) {
        let res = 0

        for (const x of nums) {
            res = res ^ x
        }

        return res
    }
}
