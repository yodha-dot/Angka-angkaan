function cekAngka() {

    const number = Number(document.getElementById("number").value);

    let hasil = "";

    if (number < 10) {
        hasil = "Satuan";
    } 
    else if (number === 85) {
        hasil = "IQ Yeja Arap 😎";
    } 
    else if (number < 100) {
        hasil = "Puluhan";
    } 
    else if (number < 1000) {
        hasil = "Ratusan";
    } 
    else {
        hasil = number;
    }

    document.getElementById("hasil").innerHTML = hasil;

}
