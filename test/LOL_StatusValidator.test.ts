import { describe, expect, test } from '@jest/globals';
import { Interfaces, Validators } from '../src/index';

describe('Has a valid ContentDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject = {
			local: 'en_US',
			content: 'Some content',
		};

		let result: any = Validators.ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid ContentDTO - Validate using validator', () => {

	test('Using a missing field, invalid data', () => {
		const jsonObject = {
			local: 'en_US',
		};

		let result = Validators.ContentValidator.validate(jsonObject);

		expect(result).not.toBeNull();
		expect(result.success).toBe(false);
		expect(result.error).not.toBeNull();
	});

});

describe('Has a valid UpdateDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IUpdateDTO_v4 = {
			id: 1,
			author: 'Riot',
			publish: true,
			publish_locations: ['riotclient', 'riotstatus'],
			translations: [
				{ local: 'en_US', content: 'Translated content' },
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

});

describe('Has an invalid UpdateDTO - Validate using validator', () => {

	test('Using a non-integer id, invalid data', () => {
		const jsonObject = {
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

});

describe('Has a valid StatusDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
		const jsonObject: Interfaces.IStatusDTO_v4 = {
			id: 1,
			maintenance_status: 'scheduled',
			incident_severity: 'warning',
			titles: [
				{ local: 'en_US', content: 'Maintenance' },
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

});

describe('Has an invalid StatusDTO - Validate using validator', () => {

	test('Using a missing maintenance_status, invalid data', () => {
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

});

describe('Has a valid PlatformDataDTO - Validate using validator', () => {

	test('Using JSON object is valid', () => {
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

		if (!result.success) {
			console.log(result.error);
		}

		expect(result).not.toBeNull();
		expect(result.success).toBe(true);
	});

});

describe('Has an invalid PlatformDataDTO - Validate using validator', () => {

	test('Using an unknown extra field, invalid data (strict)', () => {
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
