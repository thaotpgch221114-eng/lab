// public/scripts/validation.js
function checkPass() {
  const password = document.getElementById('password').value;
  const retype = document.getElementById('retype').value;
  const error = document.getElementById('retype_error');

  if (retype !== password) {
    error.innerHTML = "Retype password does not match!";
    return false; // Ngăn form submit
  } else {
    error.innerHTML = ""; // Xóa lỗi cũ
    return true; // Cho phép form submit
  }
}