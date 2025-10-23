// Script de test pour la validation du numéro de téléphone
const phoneRegex = /^(\+33|0)[1-9](\d{8})$/;

const testPhones = [
  '0123456789',      // ✅ Valide
  '+33123456789',    // ✅ Valide
  '0612345678',      // ✅ Valide
  '+33612345678',    // ✅ Valide
  '012345678',       // ❌ Trop court
  '01234567890',     // ❌ Trop long
  '1123456789',      // ❌ Commence par 1
  '012345678a',      // ❌ Contient des lettres
  '1234567890',      // ❌ Format incorrect
  ''                 // ✅ Vide (optionnel)
];

console.log('🧪 Test de validation des numéros de téléphone français :\n');

testPhones.forEach(phone => {
  const isValid = phone === '' || phoneRegex.test(phone);
  const status = isValid ? '✅ VALIDE' : '❌ INVALIDE';
  console.log(`${phone || '(vide)'} → ${status}`);
});

console.log('\n📋 Formats acceptés :');
console.log('- 0123456789 (commence par 0)');
console.log('- +33123456789 (format international)');
console.log('- Champ optionnel (peut être vide)');
console.log('\n🚀 La validation est prête pour votre application e-commerce !');
