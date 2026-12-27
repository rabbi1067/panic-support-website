/**
 * Settings control for the neutral faith / reflection chooser
 * (issue #350, replacing the Islam-only toggle from #125).
 * The choice stays on this device only — it is not synced or shared,
 * and it can be changed or cleared here at any time.
 */
import { useLanguage } from '../i18n/LanguageContext';
import FaithChooser from './FaithChooser';
import { Card } from './ui';

export default function IslamicComfortSettings() {
  const { tr } = useLanguage();
  return (
    <Card>
      <h3 className="mb-1 font-display text-lg text-mist-50">
        {tr('Faith & reflection choice', 'ধর্ম ও ভাবনার পছন্দ')}
      </h3>
      <p className="mb-3 text-sm leading-relaxed text-mist-400">
        {tr(
          'Optional, hidden until you choose a path. Not medical treatment. This device only.',
          'ঐচ্ছিক, পথ না বাছলে লুকানো। চিকিৎসা নয়। শুধু এই ডিভাইসে।',
        )}
      </p>
      <FaithChooser />
    </Card>
  );
}
