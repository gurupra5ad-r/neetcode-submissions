class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    subsets(nums) {
        const result = []
        this.subsetsHelper([], nums, 0, result)
        return result
    }

    subsetsHelper(subset, nums, i, result) {
        if (i === nums.length) {
            result.push([...subset])
            return
        }
        this.subsetsHelper(subset, nums, i + 1, result)
        subset.push(nums[i])
        this.subsetsHelper(subset, nums, i + 1, result)
        subset.pop()
    }
}
