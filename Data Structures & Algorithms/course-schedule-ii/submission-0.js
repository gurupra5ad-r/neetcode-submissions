class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses, prerequisites) {
        const indegree = Array(numCourses).fill(0)
        const adj = Array.from({length: numCourses}, () => [])

        for (const [src, dst] of prerequisites) {
            indegree[dst]++
            adj[src].push(dst)
        }

        const q = new Queue()
        
        for (let i = 0; i < numCourses; i++) {
            if (indegree[i] === 0) {
                q.push(i)
            }
        }

        let finish = 0;
        const output = new Array(numCourses)

        while (!q.isEmpty()) {
            let node = q.pop()
            output[numCourses - finish - 1] = node
            finish++

            for (let nei of adj[node]) {
                indegree[nei]--

                if (indegree[nei] === 0)
                    q.push(nei)
            }
        }

        if (finish !== numCourses)
            return []
        
        return output
    }
}
