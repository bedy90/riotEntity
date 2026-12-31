import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid TFT_Status ContentDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			locale: 'en_US',
			content: 'Some content',
		};

		let result: any = Validators.TFT_ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.ITFT_ContentDTO_v1 = {
			locale: 'en_US',
			content: 'Some content',
		};

		let result: any = Validators.TFT_ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Status ContentDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			locale: 'en_US',
		};

		let result = Validators.TFT_ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			locale: 'en_US',
			content: 'Some content',
			unknownField: 'nope',
		};

		let result = Validators.TFT_ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Status UpdateDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			id: 1,
			author: 'Riot',
			publish: true,
			publish_locations: ['game'],
			translations: [
				{ locale: 'en_US', content: 'Translated content' },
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

	test('Using a typed JSON object (with a nested translations sub-entity), is valid', () => {
		const jsonObject: Interfaces.ITFT_UpdateDTO_v1 = {
			id: 1,
			author: 'Riot',
			publish: true,
			publish_locations: ['game'],
			translations: [
				{ locale: 'en_US', content: 'Translated content' },
			],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result: any = Validators.TFT_UpdateValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Status UpdateDTO - Validate using validator', () => {

	// 1.5 is still a valid TS `number`, so this fixture can be typed - it's Zod's `.int()`
	// refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a non-integer id, invalid data', () => {
		const jsonObject: Interfaces.ITFT_UpdateDTO_v1 = {
			id: 1.5,
			author: 'Riot',
			publish: true,
			publish_locations: ['game'],
			translations: [],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result = Validators.TFT_UpdateValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			author: 'Riot',
			publish: true,
			publish_locations: ['game'],
			translations: [],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result = Validators.TFT_UpdateValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid TFT_Status StatusDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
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

	test('Using a typed JSON object is valid', () => {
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

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid TFT_Status StatusDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing incident_severity, invalid data', () => {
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

	// 1.5 is still a valid TS `number`, so the whole StatusDTO fixture can be typed - it's the
	// nested update's Zod `.int()` refinement that rejects it.
	test('Using a typed JSON object with an invalid nested update sub-entity (non-integer id), invalid data', () => {
		const jsonObject: Interfaces.ITFT_StatusDTO_v1 = {
			id: 1,
			maintenance_status: 'complete',
			incident_severity: 'info',
			titles: [],
			updates: [
				{
					id: 1.5,
					author: 'Riot',
					publish: true,
					publish_locations: ['game'],
					translations: [],
					created_at: '2026-12-01T00:00:00Z',
					updated_at: '2026-12-02T00:00:00Z',
				},
			],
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

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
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

	test('Using a typed JSON object is valid', () => {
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

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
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
