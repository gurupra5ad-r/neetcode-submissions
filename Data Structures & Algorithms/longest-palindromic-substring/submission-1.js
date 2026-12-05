class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        const n = s.length

        if (n < 3 && s[0] === s[n - 1])
            return s
        
        const lp = Array.from({length : n}, () => new Array(n).fill(false))
        let start = 0, maxLen = 1
        
        for (let i = n - 1; i >= 0; i--) {
            for (let j = i; j < n; j++) {
                if (s[i] === s[j] && (j - i < 2 || lp[i + 1][j - 1])) {
                    lp[i][j] = true

                    if (j - i + 1 > maxLen) {
                        start = i
                        maxLen = j - i + 1
                    }
                }
            }
        }
        return s.substring(start, start + maxLen)
    }
}
