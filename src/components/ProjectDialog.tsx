import { useEffect, useRef } from 'react';
import type { Project } from '../content';

interface ProjectDialogProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !project) return;
    dialog.showModal();
    return () => dialog.close();
  }, [project]);

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="case-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {project && (
        <article className="case-study">
          <header className="case-nav">
            <span>{project.category}</span>
            <button className="text-button close-button" onClick={onClose} autoFocus>
              Close <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className="case-heading">
            <p className="eyebrow">Selected work / {project.year}</p>
            <h2 id="case-title">{project.title}</h2>
            <p className="case-introduction">{project.introduction}</p>
          </div>
          <div className="case-description">
            <ul className="case-disciplines" aria-label="Disciplines">
              {project.disciplines.map((discipline) => <li key={discipline}>{discipline}</li>)}
            </ul>
            <div>
              {project.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {project.liveUrl && (
                <a className="case-live-link" href={project.liveUrl} target="_blank" rel="noreferrer">
                  Visit live project
                </a>
              )}
            </div>
          </div>
          <div className={`case-images case-images--${project.cover}`}>
            {project.images.map((image) => (
              <figure key={image.src}>
                <img src={image.src} alt={image.alt} loading="lazy" />
                <figcaption>{image.caption}</figcaption>
              </figure>
            ))}
          </div>
          <footer className="case-footer">
            <span>Made with intention.</span>
            <button className="text-button" onClick={onClose}>Back to selected work</button>
          </footer>
        </article>
      )}
    </dialog>
  );
}
