// Bitcoin Household Plan core: secret detection (safety.js, still served on pymtw.com).
// 2026-12-16 re-baseline: binder.js (answer files, reminder, binder rendering) moved to pymtw-household.vercel.app with the
// builder on Dec 12, so only the secret-detection checks remain here.
const assert=require('node:assert/strict');
const S=require('../tools/bitcoin-household-plan/safety.js');
const seed12='abandon ability able about above absent absorb abstract absurd abuse access accident';
assert.ok(S.check(seed12).block,'12 words');
assert.ok(S.check('1. abandon 2. ability 3. able 4. about 5. above 6. absent 7. absorb 8. abstract 9. absurd 10. abuse 11. access 12. accident').block,'numbered');
assert.ok(S.check((seed12+' ').repeat(2)).block,'24 words');
assert.ok(S.check('aban abil able abou abov abse abso abst absu abus acce acci').block,'4-letter prefixes');
assert.ok(S.check('xprv9s21ZrQH143K3QTDL4LXw2F7HEK3wJUD2nW2nRk4stbPy6cq3jPPqjiChkVvvNKmPGJxWUtg6LnF5kejMRNNU3TGtRBeJgk33yuGBxrMPHi').block,'xprv');
assert.ok(S.check('5HueCGU8rMjxEXxiPuD5BDku4MkFqeZyd4dZ1jvhTVqvbTLvyTJ').block,'WIF');
assert.equal(S.check('bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq'),null,'an address is fine');
assert.equal(S.check('My sister Sam knows where the hardware wallet is and will call our attorney about the will and the estate plan.'),null,'prose is fine');
console.log('bitcoin household plan safety checks passed');
