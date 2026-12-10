import assert from "node:assert/strict";
import { kontrol } from "./worker.js";

// Normal durum testleri
assert.equal(kontrol(5), "Normal");
assert.equal(kontrol(8), "Normal");

// Riskli durum testi
assert.equal(kontrol(12), "Riskli");

console.log("Tüm testler başarılı!");
