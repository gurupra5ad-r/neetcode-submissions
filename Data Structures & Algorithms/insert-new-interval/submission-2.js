class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        const sorted = [...intervals, newInterval];
        sorted.sort((a, b) => a[0] - b[0]);
        const results = new Array();

        for (let i = 0; i < sorted.length; i++) {
            if (results.length > 0 && sorted[i][0] <= results.at(-1)[1]) {
                results.at(-1)[1] = Math.max(results.at(-1)[1], sorted[i][1]);
            } else {
                results.push(sorted[i]);
            }
        }

        return results;
    }
}
