const trip: string = "Pokhara trip";
const people: number = 5;

const sitaPaid: number = 2400;
const hariPaid: number = 6000;
const gitaPaid: number = 4000;
const ramPaid: number = 0;
const bikashPaid: number = 1600;

let total: number = 0;
total = total + sitaPaid;
total = total + hariPaid;
total = total + gitaPaid;
total = total + ramPaid;
total = total + bikashPaid;

const share: number = total / people;

const sitaBalance: number = sitaPaid - share;
const hariBalance: number = hariPaid - share;
const gitaBalance: number = gitaPaid - share;
const ramBalance: number = ramPaid - share;
const bikashBalance: number = bikashPaid - share;

console.log(`${trip}: ${people} people, Rs ${total} in all`);
console.log(`Each share: Rs ${share}`);
console.log(`Sita paid Rs ${sitaPaid}. Balance: Rs ${sitaBalance}`);
console.log(`Hari paid Rs ${hariPaid}. Balance: Rs ${hariBalance}`);
console.log(`Gita paid Rs ${gitaPaid}. Balance: Rs ${gitaBalance}`);
console.log(`Ram paid Rs ${ramPaid}. Balance: Rs ${ramBalance}`);
console.log(`Bikash paid Rs ${bikashPaid}. Balance: Rs ${bikashBalance}`);

const check: number = sitaBalance + hariBalance + gitaBalance + ramBalance + bikashBalance;
const label: string = "Balances add up to zero:";

console.log(label, check === 0);
