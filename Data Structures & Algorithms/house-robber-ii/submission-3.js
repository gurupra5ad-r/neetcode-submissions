class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    rob(nums) {
        if (nums.length === 0) return 0;
        if (nums.length === 1) return nums[0];

        return Math.max(
            this.robLinear(nums, 1, nums.length - 1),
            this.robLinear(nums, 0, nums.length - 2),
        );
    }

    robLinear(nums, start, end) {
        let prev2 = 0;
        let prev1 = 0;

        for (let i = start; i <= end; i++) {
            const curr = Math.max(nums[i] + prev2, prev1);
            prev2 = prev1;
            prev1 = curr;
        }
        return prev1;
    }
}
