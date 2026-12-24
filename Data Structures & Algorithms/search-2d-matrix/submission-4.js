class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let n = matrix.length,
            m = matrix[0].length;
        let low = 0,
            high = m * n - 1;

        while (low <= high) {
            const mid = Math.floor((high + low) / 2);
            const curr = this.getCurr(matrix, mid);

            if (curr > target) high = mid - 1;
            else if (curr < target) low = mid + 1;
            else return true;
        }
        return false;
    }

    getCurr(matrix, idx) {
        const m = matrix[0].length;
        let [i, j] = [Math.floor(idx / m), idx % m];
        return matrix[i][j];
    }
}
