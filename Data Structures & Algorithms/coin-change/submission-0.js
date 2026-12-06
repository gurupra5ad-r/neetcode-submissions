class Solution {
    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins, amount) {
        const coinCount = new Array(amount + 1).fill(amount + 1);
        coinCount[0] = 0;

        for (let i = 1; i <= amount; i++) {
            for (let j = 0; j < coins.length; j++) {
                if (coins[j] <= i) {
                    coinCount[i] = Math.min(coinCount[i], 1 + coinCount[i - coins[j]]);
                }
            }
        }
        return coinCount[amount] > amount ? -1 : coinCount[amount];
    }
}
