function palindrome(str) {
  const alpNumStr = str.replace(/[^a-zA-Z0-9]/gi, '').toLowerCase();
  if (alpNumStr.length === 1) {
    return true;
  } else if (alpNumStr.length % 2 === 0) {
    for (let i = 0; i < alpNumStr.length / 2; i++) {
      if (alpNumStr[i] !== alpNumStr[alpNumStr.length - i - 1]) {
        return false;
      }
    }
  } else if (alpNumStr.length % 2 === 1) {
    for (let i = 0; i < ((alpNumStr.length / 2) - 0.5); i++) {
      if (alpNumStr[i] !== alpNumStr[alpNumStr.length - i - 1]) {
        return false;
      }
    }
  }
  return true;
}


console.log(palindrome("eye"));  //  true
console.log(palindrome("_eye"));  //  true
console.log(palindrome("race car"));  //  true
console.log(palindrome("not a palindrome"));  //  false
console.log(palindrome("A man, a plan, a canal. Panama"));  //  true
console.log(palindrome("never odd or even"));  //  true
console.log(palindrome("nope"));  //  false
console.log(palindrome("almostomla"));  //  false
console.log(palindrome("My age is 0, 0 si ega ym."));  //  true
console.log(palindrome("1 eye for of 1 eye."));  //  false
console.log(palindrome("0_0 (: /-\ :) 0-0"));  //  true
console.log(palindrome("five|\_/|four"));  //  false