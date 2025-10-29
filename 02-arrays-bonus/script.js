const teachers = [
  'Nathan',
  'Ed',
  'Fabio',
  'Phil',
  'Carlo',
  'Lewis',
  'Luca'
]; // NON MODIFICARE QUESTA VARIABILE

// 1. Inverti l'ordine degli insegnanti nell'array teachers
// e salva il risultato nella variabile reversedTeachers

// PROPRIETA
const reversedTeachers = teachers.reverse();
console.log(reversedTeachers);

// RESET
teachers.reverse();

// A MANO
let teachersRiversato = [];
for (let i = teachers.length - 1; i >= 0; i--) {
  teachersRiversato.push(teachers[i])
}
console.log(teachersRiversato);



// 2. Crea un nuovo array chiamato 'longNames' che contenga solo gli insegnanti
// con un nome di lunghezza maggiore o uguale a 5 caratteri
const longNames = [];
for (let i = 0; i < teachers.length; i++) {
  if (teachers[i].length >= 5) {
    longNames.push(teachers[i]);
  }
}
console.log(longNames);



// 3. Rimuovi 'Ed' dall'array teachers

for (let i = 0; i < teachers.length; i++) {
  if (teachers[i].toLowerCase() === "ed") {
    teachers.splice(i, 1);
  }
}
console.log(teachers);


// 4. Verifica se 'Fabio' è presente nell'array teachers
// e salva il risultato nella variabile isFabioPresent
let isFabioPresent;
for (let i = 0; i < teachers.length; i++) {
  if (teachers[i].toLowerCase() === "fabio") {
    isFabioPresent = true;
  } else {
    isFabioPresent = false;
  }
}
console.log(isFabioPresent);



// 5. Unisci tutti gli insegnanti nell'array teachers in una stringa  separata da virgole e salvala nella variabile teachersString
// PROPRIETA
const teachersString = teachers.join(",");
console.log(teachersString);

// A MANO
let stringaInsegnanti = teachers[0];
for(let i = 1; i < teachers.length; i++){
  stringaInsegnanti = (stringaInsegnanti + "," + teachers[i]);
}

console.log(stringaInsegnanti);

