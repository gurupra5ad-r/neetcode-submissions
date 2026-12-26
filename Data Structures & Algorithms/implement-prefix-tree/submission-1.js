class TrieNode {
    constructor(c) {
        this.char = c
        this.children = new Map()
        this.isEnding = false
    }
}

class PrefixTree {
    constructor() {
        this.root = new TrieNode('$')
    }

    /**
     * @param {string} word
     * @return {void}
     */
    insert(word) {
        let node = this.root
        for (const c of word) {
            if (!node.children.has(c)) {
                node.children.set(c, new TrieNode(c))
            }
            node = node.children.get(c)
        }
        node.isEnding = true
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let node = this.root
        for (const c of word) {
            if (!node.children.has(c))
                return false
            node = node.children.get(c)
        }
        return node.isEnding
    }

    /**
     * @param {string} prefix
     * @return {boolean}
     */
    startsWith(prefix) {
        let node = this.root
        for (const c of prefix) {
            if (!node.children.has(c)) {
                return false
            } 
            node = node.children.get(c)
        }
        return true
    }
}

