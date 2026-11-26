class Kendaraan {
    constructor(nama) {
        this.nama = nama;
    }

    info() {
        console.log(`Kendaraan: ${this.nama}`);
    }
}

class MobilBensin extends Kendaraan {
    isiBensin(liter) {
        console.log(`${this.nama} mengisi bensin ${liter} liter`);
    }
}

class MobilListrik extends Kendaraan {
    isiDaya(kwh) {
        console.log(`${this.nama} mengisi daya ${kwh} kWh`);
    }
}

class KendaraanBensin extends MobilBensin {}
class KendaraanListrik extends MobilListrik {}
class MotorBensin extends KendaraanBensin {}

function isiSemuaBensin(daftar) {
    daftar.forEach((x) => x.isiBensin(20));
}

function isiSemuaDaya(daftar) {
    daftar.forEach((x) => x.isiDaya(40));
}

const Avanza_3374 = new KendaraanBensin("avanza_3374");
const ioniq_3374 = new KendaraanListrik("ioniq_3374");
const beat_3374 = new MotorBensin("Beat_3374");

Avanza_3374.info();
ioniq_3374.info();
beat_3374.info();

isiSemuaBensin([Avanza_3374, beat_3374]);
isiSemuaDaya([ioniq_3374]);