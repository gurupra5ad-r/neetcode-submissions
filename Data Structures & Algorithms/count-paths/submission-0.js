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
    /*
    Input - m * n array
    Output - possible unique paths that can be taken from the top-left corner of the grid (grid[0][0]) to the bottom-right corner (grid[m - 1][n - 1]).
    Conditions - you are allowed to move either down or to the right at any point in time.
    Dp table - up[i][j] = up[i][j - 1] + up[i - 1][j]
    */
}
