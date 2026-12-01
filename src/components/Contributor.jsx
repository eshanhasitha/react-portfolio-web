import SmartImg from './SmartImg';

export default function Contributor({ login, avatar }) {
  return (
    <a className="contributor-avatar" href={`https://github.com/${login}`} target="_blank" rel="noreferrer" aria-label={`Open ${login}'s GitHub profile`} title={login}>
      <SmartImg src={avatar || `https://github.com/${login}.png?size=160`} alt={`${login} GitHub profile`} loading="eager" />
    </a>
  );
}
