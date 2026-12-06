class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxProduct(nums) {
        let res = nums[0]
        let curMin = 1, curMax = 1

        for (const num of nums) {
            const tmp = curMax * num
            curMax = Math.max(Math.max(tmp, num * curMin), num)
            curMin = Math.min(Math.min(tmp, num * curMin), num)
            res = Math.max(res, curMax)
        }
        return res
    }
}
