function loginUser(){
var email=document.getElementById("email").value;
var password=document.getElementById("password").value;

if(email=="admin"&&password=="123"){
alert("Login Success");
}else{
alert("Login Failed");
}
}
