import assert from 'node:assert/strict';
import { isPalindrome } from './solution.ts';

assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
assert.equal(isPalindrome('race a car'), false);
assert.equal(isPalindrome(' '), true); // only non-alphanumeric: empty after cleaning
assert.equal(isPalindrome(''), true);
assert.equal(isPalindrome('a'), true);
assert.equal(isPalindrome('0P'), false); // digits and letters are compared, case-folded
assert.equal(isPalindrome('ab_a'), true); // underscore is skipped
assert.equal(isPalindrome('.,'), true);
assert.equal(isPalindrome('12321'), true);
assert.equal(isPalindrome('ab'), false);
console.log('ok');
