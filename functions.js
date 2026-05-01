const person = {
  name: "Mary",
  age: 30,
  married: true,
  laptop: undefined,
  walk: function () {
	return "🚶🏾‍♂️"
  },
  talk: function (name) {
	return `Hello, my name is ${name}.`;
  }
};

// properties
const personName = person.name;
const personAge = person.age;
const personMarried = person.married;
const personLaptop = person.laptop;

// console.log({ personName, personAge, personMarried });

//methods
const personWalk = person.walk();
const personTalk = person.talk("Mary");

console.log({ personWalk, personTalk, personLaptop });