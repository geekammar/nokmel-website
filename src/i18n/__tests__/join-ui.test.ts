import { describe, expect, it } from 'vitest';
import { countryLabel, localizedJoinErrors } from '../join-ui';
import { COUNTRY_CALLING_CODES, parseJoinSubmission } from '@/lib/join/validation';

describe('English join presentation', () => {
  it('preserves the Arabic validator contract and presents English errors', () => {
    const result = parseJoinSubmission({ name: '', phone: '', submissionToken: 'test-token-123456789' });
    expect(result.ok).toBe(false);
    if (result.ok) throw new Error('expected validation failure');
    expect(localizedJoinErrors(result.errors, 'ar')).toEqual(result.errors);
    expect(localizedJoinErrors(result.errors, 'en')).toMatchObject({
      name: 'Enter your full name.', phone: 'Phone number is required.',
    });
    expect(localizedJoinErrors({ phone: 'unrecognized message' }, 'en').phone).toBe('Enter a valid phone number.');
    expect(countryLabel(COUNTRY_CALLING_CODES[0], 'en')).toBe('Egypt');
    expect(countryLabel(COUNTRY_CALLING_CODES[0], 'ar')).toBe('مصر');
  });
});
