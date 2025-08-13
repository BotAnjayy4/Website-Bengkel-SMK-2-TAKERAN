function showRegistration() {
    document.querySelector('.welcome-container').style.display = 'none';
    document.getElementById('registrationForm').style.display = 'block';
}

function showMenu() {
    const number = document.getElementById('userNumber').value;
    if (number.trim() === '') {
        alert('Harap masukkan nomor induk!');
        return;
    }
    document.getElementById('registrationForm').style.display = 'none';
    document.getElementById('menu').style.display = 'block';
}
