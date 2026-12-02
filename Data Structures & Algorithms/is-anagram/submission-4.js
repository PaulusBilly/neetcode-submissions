class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.size !== t.size) {
            return false;
        }

        let sSort = s.split('').sort().join('')
        let tSort = t.split('').sort().join('')
        return sSort === tSort;
    }
}
