class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        let slow = n,
            fast = n;

        while (fast !== 1) {
            slow = this.calcNext(slow);
            fast = this.calcNext(this.calcNext(fast));

            if (slow === fast && fast !== 1) return false;
        }
        return true;
    }

    calcNext(n) {
        return String(n)
            .split("")
            .reduce((s, d) => s + parseInt(d) ** 2, 0);
    }
}
