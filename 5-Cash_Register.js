function checkCashRegister(price, cash, cid) {

  function totalCidAmount(drawer) {
    return parseFloat(drawer.reduce((acc, cur) => acc + cur).toFixed(2))
  };

  let change = { status: "", change: [] };

  let mid = cid.map(money => money[1]);
  let cidAmount = totalCidAmount(cid.map(money => money[1]));
  if (cidAmount + price - cash < 0) {
    change.status = "INSUFFICIENT_FUNDS";
  } else {
    let moneyValues = [0.01, 0.05, 0.1, 0.25, 1, 5, 10, 20, 100]
    let remainder = parseFloat((cash - price).toFixed(2));
    for (let i = 8; i > -1; i--) {
      let items = parseFloat((mid[i] / moneyValues[i]).toFixed(2));
      for (let j = items; j > 0; j--) {
        if (remainder >= moneyValues[i]) {
          mid[i] = parseFloat((mid[i] - moneyValues[i]).toFixed(2));
          remainder = parseFloat((remainder - moneyValues[i]).toFixed(2));
        }
        if (remainder === 0) {
          change.status = "OPEN";
          for (let k = 8; k > -1; k--) {
            if (cid[k][1] - mid[k] > 0) {
              change.change.push([cid[k][0], parseFloat((cid[k][1] - mid[k]).toFixed(2))]);
            }
          }
          if (totalCidAmount(mid) === 0) {
            change.status = ("CLOSED");
            change.change = [...cid];
          }
          break;
        }
      }
      if (remainder === 0) {

        break;
      }
    }
    if (remainder > 0) {
      change.status = "INSUFFICIENT_FUNDS";
    }
  }
  
  return change;

}

console.log(checkCashRegister(19.5, 20, [["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]]));  //  { status: 'OPEN', change: [ [ 'QUARTER', 0.5 ] ] }
console.log(checkCashRegister(3.26, 100, [["PENNY", 1.01], ["NICKEL", 2.05], ["DIME", 3.1], ["QUARTER", 4.25], ["ONE", 90], ["FIVE", 55], ["TEN", 20], ["TWENTY", 60], ["ONE HUNDRED", 100]]));
/*
{
  status: 'OPEN',
  change: [
    [ 'TWENTY', 60 ],
    [ 'TEN', 20 ],
    [ 'FIVE', 15 ],
    [ 'ONE', 1 ],
    [ 'QUARTER', 0.5 ],
    [ 'DIME', 0.2 ],
    [ 'PENNY', 0.04 ]
  ]
}
*/
console.log(checkCashRegister(19.5, 20, [["PENNY", 0.01], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 0], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]));  //  { status: 'INSUFFICIENT_FUNDS', change: [] }
console.log(checkCashRegister(19.5, 20, [["PENNY", 0.01], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 1], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]));  //  { status: 'INSUFFICIENT_FUNDS', change: [] }
console.log(checkCashRegister(19.5, 20, [["PENNY", 0.5], ["NICKEL", 0], ["DIME", 0], ["QUARTER", 0], ["ONE", 0], ["FIVE", 0], ["TEN", 0], ["TWENTY", 0], ["ONE HUNDRED", 0]]));
/*
{
  status: 'CLOSED',
  change: [
    [ 'PENNY', 0.5 ],
    [ 'NICKEL', 0 ],
    [ 'DIME', 0 ],
    [ 'QUARTER', 0 ],
    [ 'ONE', 0 ],
    [ 'FIVE', 0 ],
    [ 'TEN', 0 ],
    [ 'TWENTY', 0 ],
    [ 'ONE HUNDRED', 0 ]
  ]
}
*/