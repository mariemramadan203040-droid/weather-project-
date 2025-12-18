document.getElementById('city-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        const city = e.target.value;
        if(city) {
            console.log("Поиск города: " + city);
            // هنا يمكنك إضافة كود جلب بيانات الطقس من API
        }
    }
});

document.querySelector('.location-btn').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition((position) => {
            alert("Ваше местоположение определено!");
        }, () => {
            alert("Не удалось определить местоположение.");
        });
    } else {
        alert("Ваш браузер не поддерживает геолокацию.");
    }
});