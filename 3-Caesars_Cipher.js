function rot13(str) {
  const nonAlp = /[^\w ]/g.test(str);
  if(nonAlp) {
    let string = str.slice(0, str.length - 1);
    return rot13(string) + str[str.length -1];
  }
  const strArr = str.split(" ");
  const alphabetW0 = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const words = strArr.map( 
    word => {
      const letters = [...word].map(
        letter => {
          let ind = alphabetW0.indexOf(letter);
          let index = (ind + 13) % 26;
          return alphabetW0[index];
        }
      )
      return letters.join("");
    }
  )
  return words.join(" ");
}

console.log(rot13("SERR PBQR PNZC"));  //  FREE CODE CAMP
console.log(rot13("SERR CVMMN!"));  //  FREE PIZZA!
console.log(rot13("SERR YBIR?"));  //  FREE LOVE?
console.log(rot13("GUR DHVPX OEBJA SBK WHZCF BIRE GUR YNML QBT."));  //  THE QUICK BROWN FOX JUMPS OVER THE LAZY DOG.