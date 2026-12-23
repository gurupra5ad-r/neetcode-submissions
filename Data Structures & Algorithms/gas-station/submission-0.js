class Solution {
    /**
     * @param {number[]} gas
     * @param {number[]} cost
     * @return {number}
     */
    canCompleteCircuit(gas, cost) {
        const n = gas.length;
        const contribution = gas.map((g, i) => g - cost[i]);
        let petrol = 0,
            answer = 0;

        if (contribution.reduce((total, n) => total + n, 0) < 0) return -1;

        for (let i = 0; i < n; i++) {
            petrol = petrol + contribution[i];

            if (petrol < 0) {
                petrol = 0;
                answer = i + 1;
            }
        }

        return answer;
    }
}
