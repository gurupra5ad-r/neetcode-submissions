class Solution {
    /**
     * @param {number[][]} intervals
     * @return {number[][]}
     */
    merge(intervals) {
        intervals.sort((a, b) => a[0] - b[0])
        const output = [intervals[0]]

        for (const interval of intervals) {
            const [start, end] = interval
            const prevEnd = output[output.length - 1][1]

            if (start <= prevEnd) {
                output[output.length - 1][1] = Math.max(end, prevEnd)
            } else {
                output.push(interval)
            }
        }
        return output
    }
}
