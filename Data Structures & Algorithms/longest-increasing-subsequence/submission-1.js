class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    lengthOfLIS(nums) {
        const lis = [nums[0]];
        let lisCount = 1;

        for (let i = 1; i < nums.length; i++) {
            if (nums[i] > lis[lis.length - 1]) {
                lisCount++;
                lis.push(nums[i]);
                continue;
            }

            let left = 0,
                right = lis.length - 1;

            while (left < right) {
                const mid = Math.floor((left + right) / 2);

                if (nums[i] > lis[mid]) {
                    left = mid + 1;
                } else {
                    right = mid;
                }
            }
            lis[left] = nums[i];
        }

        return lisCount;
    }
}
