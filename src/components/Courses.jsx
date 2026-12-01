import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';

const ICON = 'https://cdn.simpleicons.org/';

export default function Courses() {
  return (
    <section id="courses">
      <span className="eyebrow reveal">Professional Development</span>
      <SplitText as="h2" className="title" text="Courses & Certifications" />
      <div className="course-grid">
        {CONFIG.courses.map((course) => (
          <a className="course-card glass reveal" href={course.url} target="_blank" rel="noreferrer" key={course.name}>
            <SmartImg className="color-logo course-logo" src={course.logo.startsWith('http') ? course.logo : `${ICON}${course.logo}`} alt={course.provider} />
            <div><h3>{course.name}</h3><p>{course.provider} · {course.year}</p></div>
            <span className="course-open" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}
