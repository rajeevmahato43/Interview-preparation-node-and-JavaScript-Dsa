function showSloppyThis() {
  return this === globalThis;
}

function showStrictThis() {
  "use strict";
  return this;
}

// ❌ COMMON BUG (sloppy mode): Standalone call silently exposes globalThis
console.log("Sloppy this is globalThis:", showSloppyThis()); // Sloppy this is globalThis: true

// ✅ CORRECT (strict mode): Standalone call keeps this as undefined
console.log("Strict this:", showStrictThis());

var x = 10;

console.log(globalThis.x); // undefined