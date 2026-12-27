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

    test('too_big on a non-string origin falls through to the default Zod message', () => {
        // No schema in the library currently has a numeric .max() without a local message
        // (see src/schema/**), so this exercises the `too_big` branch for a non-string
        // `issue.origin` directly against the global error map (the `break` at the end of
        // that case, falling through to `return undefined`).
        const ProbeNumber = z.strictObject({
            level: z.number().max(5),
        });

        const result = ProbeNumber.safeParse({ level: 10 });

        expect(result.success).toBe(false);
        expect(result.error?.message).not.toContain('is required');
        expect(result.error?.message).not.toContain('or fewer characters long');
    });

    test('too_small on a non-string origin falls through to the default Zod message', () => {
        // Mirror of the test above, for the `too_small` case's own `break` (non-string origin).
        const ProbeNumber = z.strictObject({
            level: z.number().min(5),
        });

        const result = ProbeNumber.safeParse({ level: 1 });

        expect(result.success).toBe(false);
        expect(result.error?.message).not.toContain('is required');
        expect(result.error?.message).not.toContain('or more characters long');
    });

    test('exact length too long -> "Must be N characters long" (too_big, exact)', () => {
        // Mirror of the "too short" .length() case above, but for the too_big branch's
        // `issue.exact` true path (a .length() field can fail either way).
        const result = Probe.safeParse({
            puuid: 'x'.repeat(79), gameName: 'abc', tagLine: 'a', level: 1,
        });

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('puuid : Must be 78 characters long');
    });

    test('root-level type error -> empty issue path falls back to "value"', () => {
        // issue.path is empty when the failing value is the root itself, not a field.
        const result = Probe.safeParse('not an object');

        expect(result.success).toBe(false);
        expect(result.error?.message).toContain('not an object');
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
