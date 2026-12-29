class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[][]}
     */
    combinationSum(nums, target) {
        const result = [];
        this.combinationSumHelper([], nums, 0, result, target);
        return result;
    }

    combinationSumHelper(subset, nums, i, result, target) {
        if (i === nums.length) {
            if (target === 0) result.push([...subset]);
            return;
        }
        if (target < 0) return;
        this.combinationSumHelper(subset, nums, i + 1, result, target);
        subset.push(nums[i]);
        target -= nums[i];
        this.combinationSumHelper(subset, nums, i, result, target);
        subset.pop();
    }
}
