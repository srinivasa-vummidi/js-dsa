const reverseInteger = (num) => {
    let reversed = 0, original = num;
    num = Math.abs(num);
    while(num > 0){
        const rem = num % 10;
        reversed = reversed * 10 + rem;
        num = Math.floor(num / 10);
    }
    return original < 0 ? -reversed : reversed;
}

module.exports = reverseInteger;