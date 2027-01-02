import type { Locale } from './config';
import type { CountryCallingCode } from '@/lib/join/validation';

const countryNames = new Intl.DisplayNames(['en'], { type: 'region' });
export function countryLabel(country: CountryCallingCode, locale: Locale): string {
  return locale === 'en' ? countryNames.of(country.code) ?? country.code : country.label;
}

// Keep API/validation semantics untouched. The legacy API sends Arabic human-readable
// messages, so known messages receive a precise translation and unknown ones
// get actionable field-level English copy rather than leaking untranslated text.
const englishMessages: Record<string, string> = {
  'رقم الهاتف مطلوب.': 'Phone number is required.',
  'استخدم أرقام الهاتف فقط، مع رمز الدولة عند الحاجة.': 'Enter phone digits only, with a country code if needed.',
  'اختر رمز الدولة، أو أدخل الرقم بصيغة دولية تبدأ بـ +.': 'Choose a country code or enter an international number starting with +.',
  'رمز الدولة غير مدعوم.': 'This country code is not supported.',
  'رقم الهاتف غير صالح.': 'Enter a valid phone number.',
  'رقم الهاتف غير صالح. أدخله بصيغة دولية صحيحة مع رمز الدولة.': 'Enter a valid international phone number with the country code.',
  'النص أطول من الحد المسموح.': 'The text exceeds the allowed length.',
  'أدخل الاسم الكامل.': 'Enter your full name.',
  'الاسم أطول من الحد المسموح.': 'The name exceeds the allowed length.',
  'الاسم يحتوي رموزاً غير صالحة.': 'The name contains unsupported characters.',
  'رقم الهاتف أطول من الحد المسموح.': 'The phone number exceeds the allowed length.',
  'أدخل بريداً إلكترونياً صالحاً أو اتركه فارغاً.': 'Enter a valid email address or leave it blank.',
  'البريد الإلكتروني أطول من الحد المسموح.': 'The email address exceeds the allowed length.',
  'إصدار العرض غير صالح.': 'The offer is invalid. Refresh the page and try again.',
  'إصدار العرض مطلوب عند اختيار خطة.': 'Refresh the page to review the selected offer.',
  'اختر خطة صالحة أو أزل اختيار الخطة.': 'Choose a valid plan or clear your selection.',
  'رمز الإرسال غير صالح.': 'Refresh the page and try again.',
};
const fieldMessages: Record<string, string> = {
  name: 'Enter a valid full name.',
  phone: 'Enter a valid phone number.',
  email: 'Enter a valid email address or leave it blank.',
  countryCode: 'Choose a valid country code.',
  businessActivity: 'Check the business activity text.',
  planSlug: 'Choose a valid plan or clear your selection.',
  offerVersion: 'Refresh the page to review the selected offer.',
};
export function localizedJoinErrors(errors: Record<string, string>, locale: Locale): Record<string, string> {
  if (locale === 'ar') return errors;
  return Object.fromEntries(Object.entries(errors).map(([field, message]) => [
    field, englishMessages[message] ?? fieldMessages[field] ?? 'Check the details and try again.',
  ]));
}
