// Xəritə tənzimləmələri
var map = L.map('map', { scrollWheelZoom: false }).setView([40.4093, 49.8671], 3);
L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png').addTo(map);

var points = [
    { name: "Bakı", coords: [40.4093, 49.8671] },
    { name: "İstanbul", coords: [41.0082, 28.9784] },
    { name: "Roma", coords: [41.9028, 12.4964] },
    { name: "Dubay", coords: [25.2048, 55.2708] },
    { name: "London", coords: [51.5074, -0.1278] },
    { name: "Paris", coords: [48.8566, 2.3522] },
    { name: "Bodrum", coords: [37.0344, 27.4305] }
];

points.forEach(p => L.marker(p.coords).addTo(map).bindPopup(p.name));

let esasQiymet = 0;

// Səhifələrarası keçid funksiyası
function sehifeniGoster(id) {
    // Bütün bölmələrdən 'aktiv' klassını silirik
    document.querySelectorAll('.bolme').forEach(b => b.classList.remove('aktiv'));
    
    // Yalnız seçilən bölməni göstəririk
    let hedef = document.getElementById(id);
    if(hedef) {
        hedef.classList.add('aktiv');
        window.scrollTo({top: 0, behavior: 'smooth'});
    }
    
    // Xəritə ölçüsü problemi üçün (Ana səhifəyə qayıdanda)
    if(id === 'home') setTimeout(() => map.invalidateSize(), 400);
}

// Bilet və ya Otel seçimi
function biletSec(ad, qiymet) {
    esasQiymet = qiymet;
    document.getElementById('xulasa_istiqamet').innerText = ad;
    yenileQiymet();
    
    // Seçim edən kimi Bilet Al (rezerv) səhifəsinə keçid edir
    sehifeniGoster('rezerv');
}

// Qiymət hesablama
function yenileQiymet() {
    let sInput = document.getElementById('sernisin_sayi');
    let bSelect = document.getElementById('baqaj');
    
    let s = parseInt(sInput.value) || 1;
    let b = parseInt(bSelect.value) || 0;
    
    let yekun = (esasQiymet + b) * s;
    document.getElementById('xulasa_qiymet').innerText = yekun + " AZN";
}

// Event Listener-lər
document.addEventListener('DOMContentLoaded', function() {
    let sInput = document.getElementById('sernisin_sayi');
    let bSelect = document.getElementById('baqaj');
    
    if(sInput) sInput.addEventListener('input', yenileQiymet);
    if(bSelect) bSelect.addEventListener('change', yenileQiymet);
});

// Rezervasiyanı tamamlama
function tamamla() {
    let ad = document.getElementById('ad_soyad').value;
    let email = document.getElementById('email').value;
    
    if(!ad || !email) {
        alert("Zəhmət olmasa ad və e-poçt bölməsini doldurun!");
        return;
    }
    alert("Təşəkkürlər " + ad + "! Rezerviniz uğurla tamamlandı. Təsdiq kodu " + email + " ünvanına göndərildi.");
    sehifeniGoster('home'); // Ana səhifəyə qaytarır
}