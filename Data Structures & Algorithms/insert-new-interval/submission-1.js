class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} newInterval
     * @return {number[][]}
     */
    insert(intervals, newInterval) {
        const results = new Array();
        let [newStart, newEnd] = newInterval;
        let newStartPushed = false;

        for (let i = 0; i < intervals.length; i++) {
            const [curStart, curEnd] = intervals[i];

            if (newStart > curEnd) {
                results.push([curStart, curEnd]);
            } else if (curStart > newEnd) {
                if (!newStartPushed) {
                    results.push([newStart, newEnd]);
                    newStartPushed = true;
                }
                results.push([curStart, curEnd]);
            } else {
                newStart = Math.min(newStart, curStart);
                newEnd = Math.max(newEnd, curEnd);

                if (!newStartPushed) {
                    results.push([newStart, newEnd]);
                    newStartPushed = true;
                } else {
                    results[results.length - 1] = [newStart, newEnd];
                }
            }
        }
        if (!newStartPushed) {
            results.push([newStart, newEnd]);
            newStartPushed = true;
        }
        return results;
    }
}
