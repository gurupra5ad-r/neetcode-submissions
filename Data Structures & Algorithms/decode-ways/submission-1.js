class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    numDecodings(s) {
        const n = s.length
        let nd = 0, nd1 = 1, nd2 = 0

        for (let i = n - 1; i >= 0; i--) {
            if (s[i] === '0') {
                nd = 0
            } else {
                nd = nd1

                if (i < n - 1 && (s[i] === '1' || (s[i] === '2' && s[i + 1] < '7'))) {
                    nd += nd2
                }
            }
            nd2 = nd1
            nd1 = nd
            nd = 0
        }
        return nd1
    }
}
