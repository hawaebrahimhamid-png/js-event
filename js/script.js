let el = document.getElementById("change-bg1");
el.onclick = changebackground;

let el1 = document.getElementById("removebgh3");
el1.onmouseover = removebackground;

function changebackground() {
  document.body.style.backgroundColor = "Pink";
}

function removebackground() {
  document.body.style.backgroundColor = "";
}
let ab = document.getElementById("change-bg-listener");
ab.addEventListener("click", changebackground);

// function changebackground() {
//   document.body.style.backgroundColor = "Red";
// }

let ell = document.getElementById("nightmode");
ell.addEventListener("click", nightmode);

function nightmode() {
  let ell = document.getElementsByTagName("body");
  ell[0].classList.add("nightmode");
}
/* Form checker on submit */
let su = document.getElementById("registration-form");
su.onsubmit = formsubmitchecker;
function formsubmitchecker(e) {
  // Psudo code
  // declare a variable array, to collect errors

  // CHECK IF the value of the f Name is empty
  // use value property to find the entered value
  // If this is empty, add to the error array
  // What message (add to this to the array)
  // use innerHTML on errorsDisplay
  // Use  getElementById to choose the element

  // CHECK IF the value of the password is less than 5 char
  // use value property to find the entered value
  // If this is less than 5 (use length property), add to the error array
  // What message (message )
  // use innerHTML on errorsDisplay
  // Use  getElementById to choose the element

  // if error is empty submit
  // else
  // Stop the default behavior of the HTML from submitting the form
  // using preventDefault()

  // iterate through the error array and display each message on the errorsDisplay
  //   use innerHTML on errorsDisplay

  // Put elements in variable
  let errors = [];
  let suerrorsdisplay = document.getElementById("errorsdisplay");
  suerrorsdisplay.innerHTML = "";
  let sufirstname = document.getElementsByName("firstname");
  let supassword = document.getElementsByName("password");
  // Get their values
  let sufirstnamevalue = sufirstname[0].value;
  let supasswordvalue = supassword[0].value;
  if (!sufirstnamevalue) {
    errors.push("first name field is required");
  }
  if (!supasswordvalue) {
    errors.push("password is empty");
  } else if (supasswordvalue.length < 5) {
    errors.push("password not strong enough");
  } else {
  }
  // if (elPasswordValue.length < 5) {
  //   errors.push("Password is empty or not strong enough");
  // }
  // console.log(errors);
  if (errors.length > 0) {
    e.preventDefault(); // Stops the form from submitting
    suerrorsdisplay.style.display = "block";
    for (var i = 0; i < errors.length; i++) {
      suerrorsdisplay.innerHTML += errors[i] + "<br>";
    }
  } else {
    alert("submitted");
  }
}
/* Form checker first name on blur */
let sufirstname = document.getElementsByName("firstname");
let sufirstnameelement = sufirstname[0];
sufirstname.onblur = checkifnameisempty;
/* Form checker password on blur */
let supassword = document.getElementsByName("password");
let supasswordelement = supassword[0];
supassword.onblur = checkifpasswordqualifies;

function checkifnameisempty() {
  let suerrorsdisplay = document.getElementById("errorsdisplay");
  let sufirstname = document.getElementsByName("firstname");
  let sufirstnameelement = sufirstname[0];
  let sufirstnameelementvalue = sufirstnameelement.value;
  if (!sufirstnameelementvalue) {
    suerrorsdisplay.style.display = "block";
    suerrorsdisplay.innerHTML += "first name field is required <br>";
    sufirstnameelement.style.border = "1px solid pink";
  }
}
function checkifpasswordqualifies() {
  let suerrorsdisplay = document.getElementById("errorsdisplay");
  let supassword = document.getElementsByName("password");
  console.log(supassword);

  let supasswordelement = supassword[0];
  let supasswordvalue = supassword[0].value;
  if (supasswordvalue.length < 5) {
    suerrorsdisplay.style.display = "block";
    suerrorsdisplay.innerHTML += "password is empty or not strong enough <br>";
    supasswordelement.style.border = "1px solid pink";
  }
}
