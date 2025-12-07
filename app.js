const flags = [true, false, true, true, false];

const flagsResult = flags.map((item) => {
  if (item === true) {
    return "Да";
  } else {
    return "Нет";
  }
});

console.log(flagsResult);

// -----------------------------------------------------------

const ages = [21, 18, 17, 16, 28, 33, 15, 26];

const ageResult = ages.map((age) => {
  
    if (age >= 18) {
    return "Welcome (" + age + ")";
  } else {
    return "NO❌";
  }
});

console.log(ageResult);

// -----------------------------------------------------------


const fahrenheit = [32, 50, 68, 86];

const celsius = fahrenheit.map((f) => {
  return (f - 32) * 5 / 9;
});

console.log(celsius);

// -----------------------------------------------------------

const cards = [
  "4111 1111 1111 1111",
  "4012 8888 8888 1881",
  "5555 5555 5555 4444",
  "5105 1051 0510 5100",
  "6011 0009 9013 9424",
  "3530 1113 3330 0000",
  "6200 0000 0000 0005",
  "6759 6498 2643 8453"
];

const anonCards = cards.map((card) => {
  const numbersCard = card.replaceAll(" ", "");
  const first4 = numbersCard.slice(0, 4);
  const last2 = numbersCard.slice(-2);

  return first4 + " **** **** **" + last2;
});

console.log(anonCards);

// -----------------------------------------------------------

const gmails = [ "john@gmail.com", "sara@yahoo.com", "mike@gmail.com", "anna@outlook.com"];

const onlyGmail = gmails.filter((gmail) => {
    if (gmail.slice(-9) === ("gmail.com")) {
        return true
    } else {
        return false
    }
});

console.log (onlyGmail);

// -----------------------------------------------------------

const cars = ["01KG123FDA", "02KG321FDA", "04KG645HDH", "01KG653TYD","09KG763GTR"];

const onlyBishkek = cars.filter ((car) => {
    if(car.slice(0, 2) === ("01")) {
        return true 
    }else {
        return false
    }
});

console.log (onlyBishkek);

// -----------------------------------------------------------

const numbers = [9, 10, 7, 9, 8, 7 , 9, 10];

const sum = numbers.reduce((acc, val) => {
  return acc + val;
}, 0);

console.log(sum);

//-------------------------------------------------------------

const ageList = [14, 45, 12, 47, 69, 25, 89, 1];

const oldest = ageList.reduce((max, age) => {
  if (age > max) {
    return age;
  } else {
    return max;
  }
});

console.log(oldest);
