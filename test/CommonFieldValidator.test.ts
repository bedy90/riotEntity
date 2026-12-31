import { describe, expect, test } from '@jest/globals';
import { Validators } from '../src/index';

const validPuuid = 'pDxMtQ0DTUZAxSu3WZz9itOTPphTc-9b9uTIrQXsQGFXxhgnaIIhyfY9NEaoZZGdKD-qgYbMPK42jg';

describe('Has a valid puuid - Validate using validator', () => {

	test('Using a 78-character string, is valid', () => {
		let result = Validators.PuuidValidator.validate(validPuuid);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid puuid - Validate using validator', () => {

	test('Using a too-short string, invalid data', () => {
		let result = Validators.PuuidValidator.validate('tooShort');

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('78 characters long');
	});

	test('Using a too-long string, invalid data', () => {
		let result = Validators.PuuidValidator.validate(validPuuid + 'x');

		expect(result.success).toBe(false);
	});

	test('Using an empty string, invalid data', () => {
		let result = Validators.PuuidValidator.validate('');

		expect(result.success).toBe(false);
	});

});

describe('Has a valid gameName - Validate using validator', () => {

	test('Using a string within the 3-16 character range, is valid', () => {
		let result = Validators.GameNameValidator.validate('Player');

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid gameName - Validate using validator', () => {

	test('Using a too-short string, invalid data', () => {
		let result = Validators.GameNameValidator.validate('Pl');

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('3 or more characters long');
	});

	test('Using a too-long string, invalid data', () => {
		let result = Validators.GameNameValidator.validate('ThisGameNameIsWayTooLong');

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('16 or fewer characters long');
	});

	test('Using an empty string, invalid data', () => {
		let result = Validators.GameNameValidator.validate('');

		expect(result.success).toBe(false);
	});

});

describe('Has a valid tagLine - Validate using validator', () => {

	test('Using a string within the 3-5 character range, is valid', () => {
		let result = Validators.TagLineValidator.validate('NA1');

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid tagLine - Validate using validator', () => {

	test('Using a too-short string, invalid data', () => {
		let result = Validators.TagLineValidator.validate('NA');

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('3 or more characters long');
	});

	test('Using a too-long string, invalid data', () => {
		let result = Validators.TagLineValidator.validate('TOOLONG');

		expect(result.success).toBe(false);
		expect(result.error?.message).toContain('5 or fewer characters long');
	});

	test('Using an empty string, invalid data', () => {
		let result = Validators.TagLineValidator.validate('');

		expect(result.success).toBe(false);
	});

});
