import { OFFICIAL_LEGAL_CONTACT } from '@/content/legal-publication';
import type { PublicSettings } from './model';

// A valid owner-managed contact overrides the previously approved public mailbox.
// Unconfigured/unavailable settings cannot remove the legal contact route.
export function resolvePublicContact(settings: PublicSettings): PublicSettings & { contactEmail: string } {
  return { ...settings, contactEmail: settings.contactEmail ?? OFFICIAL_LEGAL_CONTACT };
}
