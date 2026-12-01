import { CONFIG } from '../data/config';
import SmartImg from './SmartImg';
import SplitText from './SplitText';
import Carousel from './Carousel';
import Contributor from './Contributor';

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/';
const ICONS = {
  react: 'react/react-original.svg', typescript: 'typescript/typescript-original.svg', flutter: 'flutter/flutter-original.svg', dart: 'dart/dart-original.svg',
  nodejs: 'nodejs/nodejs-original.svg', express: 'express/express-original.svg', mongodb: 'mongodb/mongodb-original.svg', docker: 'docker/docker-original.svg',
  leaflet: 'javascript/javascript-original.svg', dotnet: 'dotnetcore/dotnetcore-original.svg',
  csharp: 'csharp/csharp-original.svg', laravel: 'laravel/laravel-original.svg', php: 'php/php-original.svg', postgresql: 'postgresql/postgresql-original.svg',
  rabbitmq: 'rabbitmq/rabbitmq-original.svg', kubernetes: 'kubernetes/kubernetes-plain.svg', aws: 'amazonwebservices/amazonwebservices-original.svg',
  githubactions: 'githubactions/githubactions-original.svg', socketio: 'socketio/socketio-original.svg', tailwindcss: 'tailwindcss/tailwindcss-original.svg',
  firebase: 'firebase/firebase-plain.svg', sqlite: 'sqlite/sqlite-original.svg', azure: 'azure/azure-original.svg',
};
const ICON_FALLBACK = { jwt: 'https://cdn.simpleicons.org/jsonwebtokens/000000', powerbi: 'https://www.google.com/s2/favicons?domain=powerbi.microsoft.com&sz=128', excel: 'https://www.google.com/s2/favicons?domain=microsoft.com&sz=128' };

export default function Projects() {
  return (
    <section id="projects" className="proj">
      <span className="eyebrow reveal">Explore My Recent</span>
      <SplitText as="h2" className="title" text="Project Highlights" />
      <Carousel>
        {CONFIG.projects.map((p) => (
          <article className={`card glass${p.img ? '' : ' text-project'}`} data-tilt="" key={p.name}>
            {p.img && <div className="img">
              <span className="tag">{p.cat}</span>
              <SmartImg src={p.img} alt="Project Image" />
              <div className="desc"><b>Project Description</b>{p.desc}</div>
            </div>}
            <div className="body">
              <h3>{p.name}</h3>
              <p className="project-desc">{p.desc}</p>
              <div className="stack">
                {p.stack.map((s) => (
                  <a className="tech-logo-link" key={s} href={`https://github.com/topics/${s}`} target="_blank" rel="noreferrer" aria-label={`${s} project technology`} title={`${s} · GitHub topic`}>
                    <SmartImg className="color-logo" src={ICONS[s] ? `${DEVICON}${ICONS[s]}` : ICON_FALLBACK[s]} alt={s} />
                  </a>
                ))}
              </div>
              <div className="links">
                {p.link && <a className="btn" href={p.link} target="_blank" rel="noreferrer">{p.externalLabel === 'View LinkedIn Post' ? <svg className="github-mark linkedin-mark" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.44c.98 0 1.79-.77 1.79-1.73V1.73C24 .77 23.21 0 22.22 0Z" /></svg> : <img className="github-mark" src="https://cdn.simpleicons.org/github/ffffff" alt="" />}{p.externalLabel || 'GitHub repository'}</a>}
                {p.frontend && <a className="btn" href={p.frontend} target="_blank" rel="noreferrer"><img className="github-mark" src="https://cdn.simpleicons.org/github/ffffff" alt="" />Frontend</a>}
                {p.live && <a className="btn" href={p.live} target="_blank" rel="noreferrer">Live demo</a>}
              </div>
              {p.contributors?.length > 0 && <div className="project-contributors" aria-label="GitHub contributors">
                <span>Contributors</span>
                <div>{p.contributors.map((person) => <Contributor key={person.login} {...person} />)}</div>
              </div>}
            </div>
          </article>
        ))}
      </Carousel>
    </section>
  );
}
