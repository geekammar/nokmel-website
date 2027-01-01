import { describe, expect, it } from 'vitest';
import { EMPTY_PUBLIC_SETTINGS } from '@/lib/settings/model';
import { resolvePublicContact } from '@/lib/settings/public-contact';

describe('public legal and general contact', () => {
  it('always falls back to the owner-approved mailbox', () => {
    expect(resolvePublicContact(EMPTY_PUBLIC_SETTINGS).contactEmail).toBe('support@nokmel.tech');
  });
  it('uses the owner-managed email without losing other public channels', () => {
    const settings = { ...EMPTY_PUBLIC_SETTINGS, contactEmail: 'new@nokmel.test', contactPhone: '+201234567890' };
    expect(resolvePublicContact(settings)).toEqual(settings);
  });
});
