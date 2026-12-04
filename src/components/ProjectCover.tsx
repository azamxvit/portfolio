import { Mark } from './Mark';
import type { Project } from '../content';

export function ProjectCover({ kind }: { kind: Project['cover'] }) {
  if (kind === 'pixel') {
    return (
      <div className="project-cover pixel-cover" aria-hidden="true">
        <span className="cover-meta">AN IDEA. AN INTERFACE.</span>
        <div className="browser-frame">
          <div className="browser-chrome">
            <span className="browser-dots"><i /><i /><i /></span>
            <span>pixel-forge-ai.vercel.app</span>
            <span className="browser-plus">+</span>
          </div>
          <img src="/images/pixel-forge-home.jpg" alt="" width="785" height="780" loading="lazy" />
        </div>
        <span className="pixel-wordmark">Pixel Forge<span>AI</span></span>
        <span className="cover-note">A little imagination. A lot of possibilities.</span>
      </div>
    );
  }

  return (
    <div className="project-cover identity-cover" aria-hidden="true">
      <span className="cover-meta">A PERSONAL EXPLORATION</span>
      <div className="identity-sheet">
        <span className="identity-sheet-name">Azamat Omirtay</span>
        <Mark className="identity-sheet-mark" />
        <span className="identity-sheet-copy">Building with code.<br />Thinking in design<span>.</span></span>
        <span className="identity-sheet-handle">azamxvit_</span>
      </div>
      <div className="identity-ribbon"><span>CODE / DESIGN / CURIOSITY /</span></div>
      <span className="cover-note">An X. A spark. An underscore.</span>
    </div>
  );
}
