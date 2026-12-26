class TrieNode {
    constructor(c) {
        this.char = c;
        this.children = new Map();
        this.isEnding = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new TrieNode("$");
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let node = this.root;
        for (const c of word) {
            if (!node.children.has(c)) {
                node.children.set(c, new TrieNode(c));
            }
            node = node.children.get(c);
        }
        node.isEnding = true;
    }

    searchHelper(word, node) {
        if (word.length === 0) return node.isEnding;
        const head = word.charAt(0);
        const tail = word.substring(1);

        if (head === ".") {
            for (const [_, nextNode] of node.children) {
                if (this.searchHelper(tail, nextNode)) return true;
            }
        } else if (node.children.has(head))
            return this.searchHelper(word.substring(1), node.children.get(head));

        return false;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        return this.searchHelper(word, this.root);
    }
}
