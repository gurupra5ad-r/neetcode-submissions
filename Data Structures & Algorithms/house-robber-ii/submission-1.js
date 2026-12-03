class Solution {
    rob(nums) {
        if (nums.length === 1) return nums[0];

        if (nums.length === 2) return Math.max(nums[0], nums[1]);

        return Math.max(
            this.robLinear(nums, 1, nums.length - 1),
            this.robLinear(nums, 0, nums.length - 2),
        );
    }

    robLinear(nums, start, end) {
        if (start === end) return nums[start];

        let prev2 = nums[start];
        let prev1 = Math.max(nums[start], nums[start + 1]);

        for (let i = start + 2; i <= end; i++) {
            const curr = Math.max(nums[i] + prev2, prev1);

            prev2 = prev1;
            prev1 = curr;
        }

        return prev1;
    }
}
