const pembersih = {
    bersihkan() {
        console.log(`${this.nama} membersihkan ruangan.`);
    }
};

const pengantar = {
    antarPaket() {
        console.log(`${this.nama} mengantar paket.`);
    }
};

const penjaga = {
    patroli() {
        console.log(`${this.nama} berpatroli di area.`);
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class RobotRumah {
    constructor(nama) {
        this.nama = nama;
    }
}

class RobotKurir {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(RobotRumah, pembersih, penjaga);
applyCapabilities(RobotKurir, pengantar);

const RobotRumah_3374 = new RobotRumah("RobotRumah_XXXX");
const RobotKurir_3374 = new RobotKurir("RobotKurir_XXXX");

RobotRumah_3374.bersihkan();
RobotRumah_3374.patroli();

RobotKurir_3374.antarPaket();

console.log("\n--- Pembuktian ISP (typeof method pada tiap objek) ---");
console.log("RobotRumah_3374.bersihkan:", typeof RobotRumah_3374.bersihkan);
console.log("RobotRumah_3374.patroli:", typeof RobotRumah_3374.patroli);
console.log("RobotRumah_3374.antarPaket:", typeof RobotRumah_3374.antarPaket);

console.log("RobotKurir_3374.antarPaket:", typeof RobotKurir_3374.antarPaket);
console.log("RobotKurir_3374.bersihkan:", typeof RobotKurir_3374.bersihkan);
console.log("RobotKurir_3374.patroli:", typeof RobotKurir_3374.patroli);