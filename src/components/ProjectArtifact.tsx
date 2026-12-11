import type { Locale, Project } from '../data/portfolio';

const ARTIFACTS = {
  schedule: { file: 'schedule.png', width: 1917, height: 897, caption: { en: 'IAP planner interface with schedule checks', vi: 'Giao diện IAP với các bước kiểm tra lịch phân công' } },
  mobility: { file: 'student-service.png', width: 1868, height: 1010, caption: { en: 'Student Service screen from the project report (Figure 7.3)', vi: 'Màn hình Dịch vụ sinh viên trong báo cáo dự án (Hình 7.3)' } },
  embedded: { file: 'embedded.jpg', width: 2293, height: 1290, caption: { en: 'Assembled STM32 traffic-light hardware (Figure 1.1)', vi: 'Phần cứng đèn giao thông STM32 đã lắp ráp (Hình 1.1)' } },
} as const;

export function ProjectArtifact({ type, locale, label }: { type: Project['visual']; locale: Locale; label: string }) {
  const artifact = ARTIFACTS[type];
  const src = import.meta.env.BASE_URL + 'projects/' + artifact.file;
  const caption = artifact.caption[locale];
  return (
    <figure className={'evidence crop-' + type}>
      <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${label}: ${caption}`}>
        <img loading="lazy" decoding="async" src={src} alt={caption} width={artifact.width} height={artifact.height} />
      </a>
      <figcaption><span>{label}</span>{caption}</figcaption>
    </figure>
  );
}
