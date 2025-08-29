/*
Turn a given number (an integer > 0, < 1000) into the equivalent English words. For the purposes of this kata, no hyphen is needed in numbers 21-99.

Examples:
1   --> "one"
12  --> "twelve"
17  --> "seventeen"
56  --> "fifty six"
90  --> "ninety"
326 --> "three hundred twenty six"
*/


// Solution

function wordify(n) {
  let singleMap = {1:'one', 2:'two', 3:'three', 4:'four', 5:'five', 6:'six', 7:'seven', 8:'eight', 9:'nine'},
      oddities = {10:'ten', 11:'eleven', 12:'twelve', 13:'thirteen', 14:'fourteen', 15:'fifteen', 16:'sixteen', 17:'seventeen', 18:'eighteen', 19:'nineteen'},
      tensMap = {2:'twenty', 3:'thirty', 4:'forty', 5:'fifty', 6:'sixty', 7:'seventy', 8:'eighty', 9:'ninety'}, out = '';
  function strip(test, f, map, prefix, postfix) {
    if(n >= test) {
      out += prefix + map[Math.floor(n / f)] + postfix;
      n %= f;
    }
  }
  strip(100, 100, singleMap, '', ' hundred');
  strip(20, 10, tensMap, ' ', '');
  strip(10, 1, oddities, ' ', '');
  strip(1, 1, singleMap, ' ', '');
  return out.trim();
}

// or

function wordify(n){
  if (n<20) return ["","one","two","three","four","five","six","seven","eight","nine","ten",
  "eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"][n];
  if (n<100) return [["twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"][Math.floor((n-20)/10)],wordify(n%10)].join(" ").trim();
  if (n<1000) return [wordify(Math.floor(n/100))+" hundred",wordify(n%100)].join(" ").trim();
}
