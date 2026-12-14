const secondLargest = (arr) => {
    let firstLargest = -Infinity, secondLargest = -Infinity;
    for(const num of arr){
        if(num > firstLargest){
            secondLargest = firstLargest;
            firstLargest = num;
        } else if(num > secondLargest){
            secondLargest = num;
        }
    }
    return secondLargest;
}

module.exports = secondLargest;