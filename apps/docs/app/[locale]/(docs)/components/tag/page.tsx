import { notFound } from 'next/navigation';
import { isLocale } from '../../../../../i18n/config';
import { getDictionary } from '../../../../../i18n/getDictionary';
import { TagDocClient } from './TagDoc.client';

export default async function TagDocPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const dict = await getDictionary(params.locale);
  const t = dict.components.tag;
  if (!t) notFound();
  return <TagDocClient t={t} />;
}
