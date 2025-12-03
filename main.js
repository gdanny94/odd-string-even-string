function sortMyString(s) {
    //given a string
    //return string grouped even space than odd
    //"CodeWars" => "CdWr oeas"
    // strings are at least 8 chars long
    //create string to array for inidicies
    //if even place in first str if odd place after space
  
  let even = []
  let odd =[]
  
  s.split('').forEach((x,i) => { i % 2 === 0 ? even.push(x) : odd.push(x)})
  
  
    return `${even.join('')} ${odd.join('')}`
}

console.log(sortMyString('Playstation'))//'Pasain lytto'