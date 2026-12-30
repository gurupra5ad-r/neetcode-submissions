class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        const set = new Set();

        while (n !== 1) {
            n = this.calcNext(n);

            if (set.has(n)) return false;
            set.add(n);
        }
        return true;
    }

    calcNext(n) {
        return String(n)
            .split("")
            .reduce((s, d) => s + parseInt(d) ** 2, 0);
    }
}
