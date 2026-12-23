class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        let result = nums[0],
            curSum = 0;

        for (const num of nums) {
            curSum = Math.max(curSum + num, num);
            result = Math.max(result, curSum);
        }
        return result;
    }
}
