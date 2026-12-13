const inicio = new Date(2024, 11, 19, 0, 0, 0);

const desbloqueo = new Date(2026, 11, 19, 0, 0, 0);

const boton = document.getElementById('boton');
const mensaje = document.getElementById('mensaje');

function diferencia(a, b) {
    let y = b.getFullYear() - a.getFullYear();
    let m = b.getMonth() - a.getMonth();
    let d = b.getDate() - a.getDate();
    let h = b.getHours() - a.getHours();
    let mi = b.getMinutes() - a.getMinutes();
    let s = b.getSeconds() - a.getSeconds();

    if (s < 0) { s += 60; mi--; }
    if (mi < 0) { mi += 60; h--; }
    if (h < 0) { h += 24; d--; }
    if (d < 0) { d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); m--; }
    if (m < 0) { m += 12; y--; }

    return { y, m, d, h, mi, s };
}

function actualizar() {
    const ahora = new Date();

    const r = diferencia(inicio, ahora);
    for (const k in r) {
        document.getElementById(k).innerHTML = colorear(r[k]);;
    }

    boton.textContent = ahora >= desbloqueo ? 'Abrir mensaje' : 'Leer el 19';
}

boton.addEventListener('click', function () {
    if (new Date() < desbloqueo) {
        new bootstrap.Modal(document.getElementById('modal')).show();
    } else {
        mensaje.style.display = 'block';
        boton.style.display = 'none';
    }
});

actualizar();
setInterval(actualizar, 1000);

function colorear(numero) {
    return String(numero).replace(/[78]/g, function (d) {
        return '<span class="d' + d + '">' + d + '</span>';
    });
}
