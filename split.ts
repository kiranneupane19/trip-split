const trip = "Pokhara trip";
const people = 5;

const sitaPaid = 2400;
const hariPaid = 6000;
const gitaPaid = 4000;
const ramPaid = 0;
const bikashPaid = 1600;

let total = 0;
total = total + sitaPaid;
total = total + hariPaid;
total = total + gitaPaid;
total = total + ramPaid;

const share = total / people;
const sitaBalance = sitaPaid - share;
const hariBalance = hariPaid - share;
const gitaBalance = gitaPaid - share;
const ramBalance = ramPaid - share;

console.log(`${trip}: ${people} people, Rs ${total} in all`);
console.log(`Each share: Rs ${share}`);
console.log(`Sita paid Rs ${sitaPaid}. Balance: Rs ${sitaBalance}`);
console.log(`Hari paid Rs ${hariPaid}. Balance: Rs ${hariBalance}`);
console.log(`Gita paid Rs ${gitaPaid}. Balance: Rs ${gitaBalance}`);
console.log(`Ram paid Rs ${ramPaid}. Balance: Rs ${ramBalance}`);

const check = sitaBalance + hariBalance + gitaBalance + ramBalance;
const label = "Balances add up to zero:";
console.log(label, check === 0);
