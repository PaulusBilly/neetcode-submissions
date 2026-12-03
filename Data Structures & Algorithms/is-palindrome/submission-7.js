class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */

    isAlnum(char) {
        return (
            (char >= 'a' && char <= 'z') ||
            (char >= 'A' && char <= 'Z') ||
            (char >= '0' && char <= '9')
        );
    }

    isPalindrome(s) {
        let newString = '';
        let l = 0;
        let r = s.length -1;

        while (l < r) {
            if (!(this.isAlnum(s[l]))) {
                l++;
                continue;
            }
            if (!(this.isAlnum(s[r]))) {
                r--;
                continue;
            }
            if (s[l].toLowerCase() !== s[r].toLowerCase()) {
                return false;
            }
            l++;
            r--;
        }
        return true;

    }
}
