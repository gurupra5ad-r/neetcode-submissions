class Solution {
    rob(nums) {
        if (nums.length === 1) return nums[0];

        if (nums.length === 2) return Math.max(nums[0], nums[1]);

        return Math.max(this.robLinear(nums.slice(1)), this.robLinear(nums.slice(0, -1)));
    }

    robLinear(arr) {
        if (arr.length === 1) return arr[0];

        let prev2 = arr[0];
        let prev1 = Math.max(arr[0], arr[1]);

        for (let i = 2; i < arr.length; i++) {
            const curr = Math.max(arr[i] + prev2, prev1);

            prev2 = prev1;
            prev1 = curr;
        }

        return prev1;
    }
}
