class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let n = matrix.length,
            m = matrix[0].length;
        let i = 0,
            j = m - 1,
            curr = matrix[i][j];

        while (i < n && j >= 0) {
            curr = matrix[i][j];

            if (curr > target) j--;
            else if (curr < target) i++;
            else return true;
        }
        return false;
    }
}
