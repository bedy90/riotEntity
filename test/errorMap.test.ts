import { describe, expect, test } from '@jest/globals';
import { z } from 'zod';
import '../src/schema/index';

// These schemas carry NO local message override - they exercise the global
// customError map registered in src/schema/errorMap.ts, which every schema in
// the library picks up by default (a local message/error always still wins).
const Probe = z.strictObject({
    puuid: z.string().length(78),
    gameName: z.string().min(3).max(16),
    tagLine: z.string().nonempty(),
    level: z.number(),
});

describe('Global Zod error map (src/schema/errorMap.ts)', () => {

    test('missing field -> "<field> is required"', () => {
        const result = Probe.safeParse({ gameName: 'abc', tagLine: 'a', level: 1 });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('puuid is required');
    });

    test('wrong type -> "not a <expected type>" (not hardcoded to string)', () => {
        const result = Probe.safeParse({
            puuid: 'x'.repeat(78), gameName: 'abc', tagLine: 'a', level: 'nope',
        });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not a number');
    });

    test('exact length mismatch -> "Must be N characters long"', () => {
        const result = Probe.safeParse({
            puuid: 'short', gameName: 'abc', tagLine: 'a', level: 1,
        });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('puuid : Must be 78 characters long');
    });

    test('min length -> "Must be N or more characters long"', () => {
        const result = Probe.safeParse({
            puuid: 'x'.repeat(78), gameName: 'ab', tagLine: 'a', level: 1,
        });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('gameName : Must be 3 or more characters long');
    });

    test('max length -> "Must be N or fewer characters long"', () => {
        const result = Probe.safeParse({
            puuid: 'x'.repeat(78), gameName: 'thisNameIsTooLong', tagLine: 'a', level: 1,
        });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('gameName : Must be 16 or fewer characters long');
    });

    test('empty string on .nonempty() -> "<field> is required"', () => {
        const result = Probe.safeParse({
            puuid: 'x'.repeat(78), gameName: 'abc', tagLine: '', level: 1,
        });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('tagLine is required');
    });

    test('a local message still wins over the global map', () => {
        const WithLocalMessage = z.strictObject({
            puuid: z.string().length(78, { message: 'custom puuid message' }),
        });

        const result = WithLocalMessage.safeParse({ puuid: 'short' });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('custom puuid message');
    });

});
