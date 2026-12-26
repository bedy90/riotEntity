import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid TFT_Status ContentDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			local: 'en_US',
			content: 'Some content',
		};

		let result: any = Validators.TFT_ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Status ContentDTO - Validate using validator', () => {

	test('Using a missing field, invalid data', () => {
		const jsonObject = {
			local: 'en_US',
		};

		let result = Validators.TFT_ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Status UpdateDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_UpdateDTO_v1 = {
			id: 1,
			author: 'Riot',
			publish: true,
			publish_locations: ['game'],
			translations: [
				{ local: 'en_US', content: 'Translated content' },
			],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result: any = Validators.TFT_UpdateValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has a valid TFT_Status StatusDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_StatusDTO_v1 = {
			id: 1,
			maintenance_status: 'complete',
			incident_severity: 'info',
			titles: [],
			updates: [],
			created_at: '2026-12-01T00:00:00Z',
			archive_at: '2026-12-10T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
			platforms: ['switch'],
		};

		let result: any = Validators.TFT_StatusValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Status StatusDTO - Validate using validator', () => {

	test('Using a missing incident_severity, invalid data', () => {
		const jsonObject = {
			id: 1,
			maintenance_status: 'complete',
			titles: [],
			updates: [],
			created_at: '2026-12-01T00:00:00Z',
			archive_at: '2026-12-10T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
			platforms: ['switch'],
		};

		let result = Validators.TFT_StatusValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Status PlatformDataDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_PlatformDataDTO_v1 = {
			id: 'na1',
			name: 'North America',
			locales: ['en_US'],
			maintenances: [],
			incidents: [],
		};

		let result: any = Validators.TFT_PlatformDataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Status PlatformDataDTO - Validate using validator', () => {

	test('Using an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			id: 'na1',
			name: 'North America',
			locales: ['en_US'],
			maintenances: [],
			incidents: [],
			unknownField: 'nope',
		};

		let result = Validators.TFT_PlatformDataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
