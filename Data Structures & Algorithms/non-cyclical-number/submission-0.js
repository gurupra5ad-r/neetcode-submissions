class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        const set = new Set();
        let res = n;

        while (res !== 1) {
            res = this.calcNext(res);

            if (set.has(res)) return false;
            set.add(res);
        }
        return true;
    }

    calcNext(n) {
        return String(n)
            .split("")
            .reduce((s, d) => s + parseInt(d) ** 2, 0);
    }
}
