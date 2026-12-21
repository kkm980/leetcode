/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {

    let start = 0;
    let middle = 0;
    let end = nums.length - 1;

    while(middle <= end){

        if(nums[middle] === 0){

            [nums[start], nums[middle]] = [nums[middle], nums[start]];
            start++;
            middle++;

        }else if(nums[middle] === 1){

            middle++;

        }else{

            [nums[middle], nums[end]] = [nums[end], nums[middle]];
            end--;
        }
    }
};