class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    canJump(nums) {
        const n = nums.length

        let canReach = 0, i = 0

        while (i <= canReach && i < n) {
            canReach = Math.max(canReach, i + nums[i])
            i++
        }

        return canReach >= n - 1
    }
}
