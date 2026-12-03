class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const result = {};

        for (let i = 0; i < nums.length; i++) {
            result[nums[i]] = i; //the index is the value, the value is the key
        }

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i];
            if (result[diff] !== undefined && result[diff] !== i) {
                return [i, result[diff]];
            }
        }
    }
}
