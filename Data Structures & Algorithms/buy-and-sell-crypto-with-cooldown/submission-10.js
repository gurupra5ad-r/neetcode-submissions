class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let n = prices.length

        let buy1 = 0, buy2 = 0, sell1 = 0

        for (let i = n - 1; i >= 0; i--) {
            const buy = Math.max(sell1 - prices[i], buy1)
            const sell = Math.max(buy2 + prices[i], sell1)
            buy2 = buy1
            buy1 = buy
            sell1 = sell
        }   
        return buy1
    }
}
