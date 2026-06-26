let contacts = [];
console.log(contacts);
function addcontact(name, phone, email)
{
   let contact = {
    name: name,
    phone: phone, 
    email: email,
   };
contacts.push(contact);
}

function searchcontact(name) {
   return
contacts.find(function(contact){
   return contact.name === name;
});
}

function listcontacts() {
   contacts.sort(function(a, b) {
      return
a.name.localeCompare(b.name);
   });
   contacts.forEach(function(contact)
{
      console.log(contact);
   });
}


addcontact("Joshua", "09054841826", "josh@gmail.com");
addcontact("john", "08152677869", "john@gmail.com");
addcontact("mary", "08046498785", "mary@gmail.com");
addcontact("David", "09065486462", "david@gmail.com");
addcontact("Grace", "09164872369", "grace@gmail.com");

console.log(contacts);



console.log(searchcontact("Mary"));



listcontacts();