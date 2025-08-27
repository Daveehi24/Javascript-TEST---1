function filterVowels(str) {
  // Check if input is a number
  if (typeof str === 'number') {
    return 'not a string';
  }
  if (typeof str !== 'string') {
    return 'not a string';
  }
  
  const result = [...str.toLowerCase()]
    .filter(char => 'aeiou'.includes(char))
    .filter((char, i, arr) => arr.indexOf(char) === i)
    .join('');
  

  if (result === '') {
    return 'no vowels';
  }
  
  return result;
}

// Example usage:
console.log(filterVowels("Dave"));     