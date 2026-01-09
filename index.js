 // Test data
const animals = ['cheetah', 'dog', 'cat', 'dodobird', 'bear', 'dolphin'];
const numbers = [22, 15, 1114, 416, 37, 4];
const alumni = [
  { name: 'Ana', job: 'UBS', language: 'JavaScript', age: 24 },
  { name: 'Stephanie', job: 'JPMorgan', language: 'JavaScript', age: 25 },
  { name: 'Devonte', job: 'SqaureSpace', language: 'JavaScript', age: 27 },
  { name: 'Cielo', job: 'NYT', language: 'JavaScript', age: 25 },
  { name: 'Randy', job: 'Palo Alto', language: 'JavaScript', age: 23 },
  { name: 'Azim', job: ' UBS', language: 'JavaScript', age: 25 },
  { name: 'Melissa', job: 'NYT', language: 'JavaScript', age: 27 },
];

// Questions 1-7 (using animals array)
const pluralize = (str) => {
  return str.map(word => word + 's')
}
//console.log(pluralize(animals))




const uppercase = (str) => {
   return str.map(word => word[0].toUpperCase() + word.slice(1))
}
//console.log(uppercase(animals))




const longWords = (str) => {
    return str.filter(word => word.length > 3)
}
//console.log(longWords(animals))





const oddLength = (str) => {
    return str.filter(word => (word.length % 2 === 1))
}
//console.log(oddLength(animals))





const longToShort = (str) => {
    return str.sort((a,b) => b.length - a.length)
}
//console.log(longToShort(animals))






const noVowel = (array) => {
    return array.map(word => { //loop through each word in array
        let letters = word.split('') // splits each word into letters
        let vowels = ['a', 'e', 'i', 'o', 'u']

       let newarr = letters.map(letter => vowels.includes(letter.toLowerCase()) ? 'x' : letter) 
       //loop through each letter - if the vowels array contains the letter 
       // in the letters array return 'x' else return the letter     

       return newarr.join('') //join the letters back to words
}
)}
//console.log(noVowel(animals))






const allFour = (str) => {
    return str.every(word => {
        if (word.length === 4) {
            return true
        }
})
}
//console.log(allFour(animals))


// Questions 8-9 (using numbers array)
const sum = (nums) => {
    return nums.reduce((sum, number) => sum + number, 0)
}
//console.log(sum(numbers))




const evenNumbers = (nums) => {
    return nums.filter(number => number % 2 === 0)
}
//console.log(evenNumbers(numbers))



// Questions 10-15 (using alumni array)
const oddJob = (obj) => {
    return obj.filter(number => number.job.length % 2 === 1)
}
//console.log(oddJob(alumni))




const updateLanguage = (obj) => {
    obj.map(element => {
    if (element.language === 'JavaScript') {
        element.language = 'ES6'
    }
    })   
    return obj
}
//console.log(updateLanguage(alumni))



const orderedAlumni = (obj) => {
    return obj.sort((a, b) => b.age - a.age)
}
//console.log(orderedAlumni(alumni))






const averageAge = (obj) => {
    const totalAges = obj.reduce((total, number) => total + number.age, 0)
    return Math.round(totalAges / obj.length)
}
//console.log(averageAge(alumni))





const ninetiesBabies = (obj) => {
    return obj.filter(number => number.age > 25)
}
//console.log(ninetiesBabies(alumni))






const allUseJavaScript = (obj) => {
    return obj.every(number => number.language === 'JavaScript')
}
//console.log(allUseJavaScript(alumni))


// Test the functions
console.log('=== Testing with animals array (Questions 1-7) ===');
console.log('1. pluralize:', pluralize(animals));
console.log('2. uppercase:', uppercase(animals));
console.log('3. longWords:', longWords(animals));
console.log('4. oddLength:', oddLength(animals));
console.log('5. longToShort:', longToShort(animals));
console.log('6. noVowel:', noVowel(animals));
console.log('7. allFour:', allFour(animals));

console.log('\n=== Testing with numbers array (Questions 8-9) ===');
console.log('8. sum:', sum(numbers));
console.log('9. evenNumbers:', evenNumbers(numbers));

console.log('\n=== Testing with alumni array (Questions 10-15) ===');
console.log('10. oddJob:', oddJob(alumni));
console.log('11. updateLanguage:', updateLanguage(alumni));
console.log('12. orderedAlumni:', orderedAlumni(alumni));
console.log('13. averageAge:', averageAge(alumni));
console.log('14. ninetiesBabies:', ninetiesBabies(alumni));
console.log('15. allUseJavaScript:', allUseJavaScript(alumni));

// Export functions for testing
module.exports = {
  pluralize,
  uppercase,
  longWords,
  oddLength,
  longToShort,
  noVowel,
  allFour,
  sum,
  evenNumbers,
  oddJob,
  updateLanguage,
  orderedAlumni,
  averageAge,
  ninetiesBabies,
  allUseJavaScript,
};
