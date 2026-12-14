/* count digits without using string functions and without using built in functions */ 

function countDigits(num) {
   if(num === 0) return 1;
   num = Math.abs(num);
   let count = 0;
   while(num > 0){
    count += 1;
    num = Math.floor(num / 10);
   }
   return count;
}

module.exports = countDigits;