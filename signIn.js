

let abc = () => {
  let email = document.getElementById('email').value
  let password = document.getElementById('password').value

  if(email === "" || password === ""){
    alert("Please Fill First")
  }else{
    firebase.auth().createUserWithEmailAndPassword(email, password)
  .then((userCredential) => {
    // Signed in 
    var user = userCredential.user;
    alert("Registered")
    // ...
  })
  .catch((error) => {
    var errorCode = error.code;
    var errorMessage = error.message;
    alert(errorCode + errorMessage)
    // ..
  });
  }
}