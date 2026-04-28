function hitung() {
    let V = document.getElementById("V").value;
    let I = document.getElementById("I").value;
    let R = document.getElementById("R").value;

    V = parseFloat(V);
    I = parseFloat(I);
    R = parseFloat(R);

    if (!V && I && R) {
        V = I * R;
        document.getElementById("V").value = V;
        hasil("Menghitung Tegangan (V)");
    } 
    else if (!I && V && R) {
        I = V / R;
        document.getElementById("I").value = I;
        hasil("Menghitung Arus (I)");
    } 
    else if (!R && V && I) {
        R = V / I;
        document.getElementById("R").value = R;
        hasil("Menghitung Hambatan (R)");
    } 
    else {
        hasil("Isi 2 nilai saja!");
    }
}

function hasil(teks) {
    document.getElementById("hasil").innerHTML = teks;
}