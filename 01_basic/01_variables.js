const accountId = 12233
let accountEmail = "janedoe@goole.com"
var accountpassword = "12345"
accountCity = "Mumbai"
let accountState;

// accountId = 54565 not allowed because of const
// Parfer not to use var because of its scope issue, prefer let and const
accountEmail = "abc@abc.com"
accountpassword = "67890"
accountCity = "Pune"
console.table([accountpassword, accountCity , accountState])
console.log(accountId);
console.log(accountEmail);

 