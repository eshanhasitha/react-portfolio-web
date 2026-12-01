import { useState } from 'react';
import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';

const ICONS = {
  'TypeScript':'typescript/typescript-original.svg','JavaScript':'javascript/javascript-original.svg','C#':'csharp/csharp-original.svg','Java':'java/java-original.svg','Python':'python/python-original.svg','Dart':'dart/dart-original.svg','PHP':'php/php-original.svg','C':'c/c-original.svg','C++':'cplusplus/cplusplus-original.svg',
  'React':'react/react-original.svg','Next.js':'nextjs/nextjs-original.svg','Tailwind CSS':'tailwindcss/tailwindcss-original.svg','HTML5':'html5/html5-original.svg','CSS3':'css3/css3-original.svg','Vite':'vite/vite-original.svg',
  'ASP.NET Core':'dotnetcore/dotnetcore-original.svg','Express.js':'express/express-original.svg','Laravel':'laravel/laravel-original.svg','Node.js':'nodejs/nodejs-original.svg','REST API':'swagger/swagger-original.svg','Socket.IO':'socketio/socketio-original.svg',
  'Flutter':'flutter/flutter-original.svg','PostgreSQL':'postgresql/postgresql-original.svg','MongoDB':'mongodb/mongodb-original.svg','MySQL':'mysql/mysql-original.svg','Firebase':'firebase/firebase-plain.svg','SQLite':'sqlite/sqlite-original.svg',
  'Docker':'docker/docker-original.svg','Kubernetes':'kubernetes/kubernetes-plain.svg','AWS':'amazonwebservices/amazonwebservices-original.svg','Azure':'azure/azure-original.svg','GitHub Actions':'githubactions/githubactions-original.svg','Linux':'linux/linux-original.svg','Git':'git/git-original.svg','GitHub':'github/github-original.svg','Postman':'postman/postman-original.svg','VS Code':'vscode/vscode-original.svg','IntelliJ IDEA':'intellij/intellij-original.svg'
};
const ICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
const FALLBACK = {
  'Power BI':'https://www.google.com/s2/favicons?domain=powerbi.microsoft.com&sz=128',
  'Power Query':'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
  'DAX':'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
  'Excel':'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128',
  'JWT':'https://cdn.simpleicons.org/jsonwebtokens/000000',
};

export default function Skills() {
  const [tab, setTab] = useState(0);
  const cats = Object.entries(CONFIG.skills);
  return (
    <section id="skills">
      <span className="eyebrow reveal">Explore My</span>
      <SplitText as="h2" className="title" text="Tech Skills" />
      <div className="tabs reveal">
        {cats.map(([cat], i) => (
          <button key={cat} className={`tab${tab === i ? ' active' : ''}`} onClick={() => setTab(i)}>{cat}</button>
        ))}
      </div>
      <div>
        {cats.map(([cat, list], i) => (
          <div key={cat} className={`skill-grid${tab === i ? ' active' : ''}`}>
            {list.map((s, k) => (
              <div key={s} className="skill glass" style={{ '--i': k }} data-tilt="">
                <a className="skill-logo-link" href={`https://github.com/topics/${encodeURIComponent(s.toLowerCase().replaceAll(' ', '-'))}`} target="_blank" rel="noreferrer" title={`${s} · GitHub topic`} aria-label={`${s} GitHub topic`}>
                  <SmartImg className="ic color-logo" src={ICONS[s] ? `${ICON}${ICONS[s]}` : FALLBACK[s]} alt={s} />
                </a>
                {s}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
