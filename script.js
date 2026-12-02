let name = "Admin";

let password ="secretCode";

if (name === "Admin" && password === "secretCode")
{
    console.log("Welcome Admin");
}

else
{
    console.log("name or password is incorrect")
}

let userType = "Admin";

if (userType === "Admin" ||  userType === "Moderator")
{
    console.log("you are Admin");
}
else {
    console.log("you are User")
}

let allowedTypes = ["Admin", "Moderator"];
let typeCheck  = allowedTypes.includes(userType);

if( typeCheck)
{
    console.log("you are administrator");
}
else
{
    console.log("you are not administrator");
}

let DayOfWeek = "Friday";

