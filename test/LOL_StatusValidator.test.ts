import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid ContentDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			locale: 'en_US',
			content: 'Some content',
		};

		let result: any = Validators.ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object is valid', () => {
		const jsonObject: Interfaces.IContentDTO_v4 = {
			locale: 'en_US',
			content: 'Some content',
		};

		let result: any = Validators.ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ContentDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			locale: 'en_US',
		};

		let result = Validators.ContentValidator.validate(jsonObject);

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

		let result = Validators.ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid UpdateDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			id: 1,
			author: 'Riot',
			publish: true,
			publish_locations: ['riotclient', 'riotstatus'],
			translations: [
				{ locale: 'en_US', content: 'Translated content' },
			],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result: any = Validators.UpdateValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with a nested translations sub-entity), is valid', () => {
		const jsonObject: Interfaces.IUpdateDTO_v4 = {
			id: 1,
			author: 'Riot',
			publish: true,
			publish_locations: ['riotclient', 'riotstatus'],
			translations: [
				{ locale: 'en_US', content: 'Translated content' },
			],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result: any = Validators.UpdateValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid UpdateDTO - Validate using validator', () => {

	// 1.5 is still a valid TS `number`, so this fixture can be typed - it's Zod's `.int()`
	// refinement, not the static type, that rejects it.
	test('Using a typed JSON object with a non-integer id, invalid data', () => {
		const jsonObject: Interfaces.IUpdateDTO_v4 = {
			id: 1.5,
			author: 'Riot',
			publish: true,
			publish_locations: ['riotclient'],
			translations: [],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result = Validators.UpdateValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	test('Using an untyped JSON object missing a required field, invalid data', () => {
		const jsonObject = {
			author: 'Riot',
			publish: true,
			publish_locations: ['riotclient'],
			translations: [],
			created_at: '2026-12-01T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
		};

		let result = Validators.UpdateValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid StatusDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			id: 1,
			maintenance_status: 'scheduled',
			incident_severity: 'warning',
			titles: [
				{ locale: 'en_US', content: 'Maintenance' },
			],
			updates: [
				{
					id: 1,
					author: 'Riot',
					publish: true,
					publish_locations: ['riotstatus'],
					translations: [],
					created_at: '2026-12-01T00:00:00Z',
					updated_at: '2026-12-02T00:00:00Z',
				},
			],
			created_at: '2026-12-01T00:00:00Z',
			archive_at: '2026-12-10T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
			platforms: ['windows', 'macos'],
		};

		let result: any = Validators.StatusValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with nested titles/updates sub-entities), is valid', () => {
		const jsonObject: Interfaces.IStatusDTO_v4 = {
			id: 1,
			maintenance_status: 'scheduled',
			incident_severity: 'warning',
			titles: [
				{ locale: 'en_US', content: 'Maintenance' },
			],
			updates: [
				{
					id: 1,
					author: 'Riot',
					publish: true,
					publish_locations: ['riotstatus'],
					translations: [],
					created_at: '2026-12-01T00:00:00Z',
					updated_at: '2026-12-02T00:00:00Z',
				},
			],
			created_at: '2026-12-01T00:00:00Z',
			archive_at: '2026-12-10T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
			platforms: ['windows', 'macos'],
		};

		let result: any = Validators.StatusValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid StatusDTO - Validate using validator', () => {

	test('Using an untyped JSON object missing maintenance_status, invalid data', () => {
		const jsonObject = {
			id: 1,
			incident_severity: 'warning',
			titles: [],
			updates: [],
			created_at: '2026-12-01T00:00:00Z',
			archive_at: '2026-12-10T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
			platforms: ['windows'],
		};

		let result = Validators.StatusValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

	// 1.5 is still a valid TS `number`, so the whole StatusDTO fixture can be typed - it's the
	// nested update's Zod `.int()` refinement that rejects it.
	test('Using a typed JSON object with an invalid nested update sub-entity (non-integer id), invalid data', () => {
		const jsonObject: Interfaces.IStatusDTO_v4 = {
			id: 1,
			maintenance_status: 'scheduled',
			incident_severity: 'warning',
			titles: [],
			updates: [
				{
					id: 1.5,
					author: 'Riot',
					publish: true,
					publish_locations: ['riotstatus'],
					translations: [],
					created_at: '2026-12-01T00:00:00Z',
					updated_at: '2026-12-02T00:00:00Z',
				},
			],
			created_at: '2026-12-01T00:00:00Z',
			archive_at: '2026-12-10T00:00:00Z',
			updated_at: '2026-12-02T00:00:00Z',
			platforms: ['windows'],
		};

		let result = Validators.StatusValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid PlatformDataDTO - Validate using validator', () => {

	test('Using an untyped JSON object is valid', () => {
		const jsonObject = {
			id: 'na1',
			name: 'North America',
			locales: ['en_US'],
			maintenances: [],
			incidents: [
				{
					id: 2,
					maintenance_status: 'in_progress',
					incident_severity: 'critical',
					titles: [],
					updates: [],
					created_at: '2026-12-01T00:00:00Z',
					archive_at: '2026-12-10T00:00:00Z',
					updated_at: '2026-12-02T00:00:00Z',
					platforms: ['ios', 'android'],
				},
			],
		};

		let result: any = Validators.PlatformDataValidator.validate(jsonObject);

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

	test('Using a typed JSON object (with a nested incidents sub-entity), is valid', () => {
		const jsonObject: Interfaces.IPlatformDataDTO_v4 = {
			id: 'na1',
			name: 'North America',
			locales: ['en_US'],
			maintenances: [],
			incidents: [
				{
					id: 2,
					maintenance_status: 'in_progress',
					incident_severity: 'critical',
					titles: [],
					updates: [],
					created_at: '2026-12-01T00:00:00Z',
					archive_at: '2026-12-10T00:00:00Z',
					updated_at: '2026-12-02T00:00:00Z',
					platforms: ['ios', 'android'],
				},
			],
		};

		let result: any = Validators.PlatformDataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PlatformDataDTO - Validate using validator', () => {

	test('Using an untyped JSON object with an unknown extra field, invalid data (strict)', () => {
		const jsonObject = {
			id: 'na1',
			name: 'North America',
			locales: ['en_US'],
			maintenances: [],
			incidents: [],
			unknownField: 'nope',
		};

		let result = Validators.PlatformDataValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});
