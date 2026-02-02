const prompt = require('prompt-sync')({sigint: true});

const destinasi = prompt("Masukkan destinasi perjalanan: ");

const jarak_km = Number(prompt("Masukkan jarak perjalanan (dalam kilometer): "));

const kecepatan_km = Number(prompt("Masukkan kecepatan perjalanan (km/jam): "));
const total_waktu = Math.floor(jarak_km / kecepatan_km);

console.log(`Waktu perjalanan yang akan USER tempuh ke kota${destinasi} adalah ${total_waktu} jam`);