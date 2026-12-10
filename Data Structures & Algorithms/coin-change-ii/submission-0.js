class Solution {
    /**
     * @param {number} amount
     * @param {number[]} coins
     * @return {number}
     */
    change(amount, coins) {
        const cc = new Array(amount + 1).fill(0)

        cc[0] = 1

        for (let i = coins.length - 1; i >= 0; i--) {
            for (let a = 1; a <= amount; a++) {
                cc[a] += coins[i] <= a ? cc[a - coins[i]] : 0
            }
        }

        return cc[amount]
    }
}
