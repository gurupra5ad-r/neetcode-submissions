class Solution {
    /**
     * @param {string} s
     * @param {string[]} wordDict
     * @return {boolean}
     */
    wordBreak(s, wordDict) {
        const wordCount = new Array(s.length + 1).fill(false);
        wordCount[s.length] = true;

        for (let i = s.length - 1; i >= 0; i--) {
            for (const w of wordDict) {
                if (
                    i + w.length <= s.length &&
                    s.slice(i, i + w.length) === w
                ) {
                    wordCount[i] = wordCount[i + w.length];
                }
                if (wordCount[i]) {
                    break;
                }
            }
        }

        return wordCount[0];
    }
}