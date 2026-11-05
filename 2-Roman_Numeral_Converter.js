function convertToRoman(num) {

  let numArr = Array.from(String(num), Number);
  for (let i = numArr.length; i < 4; i++) {
    numArr.unshift(0);
  }

  const placeValues = {
    ones:       {one: "I", five: "V", nextOne: "X"},
    tens:       {one: "X", five: "L", nextOne: "C"},
    hundreds:   {one: "C", five: "D", nextOne: "M"},
    thousands:  {one: "M"}
  }

  let romanNumeral = "";

  numArr.forEach((num, index) => {
    let digitObj = placeAnalysis(index);
    romanNumeral += digitValue(num, digitObj);
  });

  function placeAnalysis(index) {
    let placeValue;
    if (index === 0) {
      placeValue = placeValues.thousands;
    } else if (index === 1) {
      placeValue = placeValues.hundreds;
    } else if (index === 2) {
      placeValue = placeValues.tens;
    } else {
      placeValue = placeValues.ones;
    }
    return placeValue;
  }

  function digitValue(figure, placeValue) {
    let digitValue;
    switch (figure) {
      case 1:
      case 2:
      case 3:
        digitValue = `${placeValue.one.repeat(figure)}`;
        break;
      case 4:
        digitValue = `${placeValue.one + placeValue.five}`;
        break;
      case 5:
        digitValue = placeValue.five;
        break;
      case 6:
      case 7:
      case 8:
        digitValue = `${placeValue.five + placeValue.one.repeat(figure - 5)}`;
          break;
      case 9:
        digitValue = `${placeValue.one + placeValue.nextOne}`;
        break;
      default:
        digitValue = "";
        break;
    }
    return digitValue;
  }
  return romanNumeral;
 }

console.log(convertToRoman(2));  //  II
console.log(convertToRoman(3));  //  III
console.log(convertToRoman(4));  //  IV
console.log(convertToRoman(5));  //  V
console.log(convertToRoman(9));  //  IX
console.log(convertToRoman(12));  //  XII
console.log(convertToRoman(16));  //  XVI
console.log(convertToRoman(29));  //  XXIX
console.log(convertToRoman(44));  //  XLIV
console.log(convertToRoman(45));  //  XLV
console.log(convertToRoman(68));  //  LXVIII
console.log(convertToRoman(83));  //  LXXXIII
console.log(convertToRoman(97));  //  XCVII
console.log(convertToRoman(99));  //  XCIX
console.log(convertToRoman(400));  //  CD
console.log(convertToRoman(500));  //  D
console.log(convertToRoman(501));  //  DI
console.log(convertToRoman(649));  //  DCXLIX
console.log(convertToRoman(798));  //  DCCXCVIII
console.log(convertToRoman(891));  //  DCCCXCI
console.log(convertToRoman(1000));  //  M
console.log(convertToRoman(1004));  //  MIV
console.log(convertToRoman(1006));  //  MVI
console.log(convertToRoman(1023));  //  MXXIII
console.log(convertToRoman(2014));  //  MMXIV
console.log(convertToRoman(3999));  //  MMMCMXCIX