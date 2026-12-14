const isPalindrome = (num) => {
    if(num < 0) return false;
    let reversed = 0, original = num;
    while(num > 0){
        const rem = num % 10;
        reversed = reversed * 10 + rem;
        num = Math.floor(num / 10);
    }
    return original === reversed;
}

module.exports = isPalindrome;