class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(m, n) {
        const uniquePaths = new Array(n).fill(1);

        for (let i = m - 2; i >= 0; i--) {
            for (let j = n - 2; j >= 0; j--) {
                uniquePaths[j] += uniquePaths[j + 1]
            }
        }

        return uniquePaths[0];
    }
}
