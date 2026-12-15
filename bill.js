// მესამე დავალება (რესტორნის ანგარიში)
const billText = "87";
console.log(billText);
const friends = 4;
console.log(friends);
const wallet = 25;
console.log(wallet);

const bill = Number (billText);
const leftover = bill % friends;
console.log(leftover);
const billPerfriends = (bill - leftover) / friends
console.log(billPerfriends);

console.log(friends % 2 === 0);

console.log(wallet > billPerfriends && bill > 0);
console.log(Number ("ten"));  // დაბეჭდა NaN  რადგან ასოებით წერია რიცხვი.
