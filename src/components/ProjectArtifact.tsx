import type { Locale, Project } from '../data/portfolio';


export function ProjectArtifact({ type, locale }: { type: Project['visual']; locale: Locale }) {
  const file = { schedule: 'schedule.png', mobility: 'student-service.png', embedded: 'embedded.jpg' }[type];
  const caption = {
    schedule: { en: 'Invigilation Planner · Schedule checks', vi: 'Invigilation Planner · Kiểm tra lịch phân công' },
    mobility: { en: 'Student Service · Figure 7.3', vi: 'Dịch vụ sinh viên · Hình 7.3' },
    embedded: { en: 'Complete hardware system · Figure 1.1', vi: 'Hệ thống phần cứng hoàn chỉnh · Hình 1.1' },
  }[type][locale];
  return <figure className={'artifact project-photo crop-' + type}>
    <a href={import.meta.env.BASE_URL + 'projects/' + file}><img loading="lazy" src={import.meta.env.BASE_URL + 'projects/' + file} alt={caption} /></a>
    <figcaption>{caption}</figcaption>
  </figure>;
}
