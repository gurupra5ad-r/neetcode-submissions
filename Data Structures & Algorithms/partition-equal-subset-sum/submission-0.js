class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canPartition(nums) {
        if (nums.reduce((a, b) => a + b, 0) % 2 > 0) {
            return false;
        }

        const target = nums.reduce((a, b) => a + b, 0) / 2;

        const partition = new Array(target + 1).fill(false);
        partition[0] = true;

        for (let i = 0; i < nums.length; i++) {
            for (let j = target; j >= nums[i]; j--) {
                partition[j] = partition[j] || partition[j - nums[i]];
            }
        }
        return partition[target];
    }
}
