import React from 'react';
import { Award, ExternalLink, FolderGit2, ShieldCheck, Sparkles, Terminal } from 'lucide-react';
import type { CertificateItem, ProjectItem } from '../data/portfolioData';

interface ProjectPreviewProps {
  project: ProjectItem | null;
}

export const ProjectHoverPreview: React.FC<ProjectPreviewProps> = ({ project }) => {
  if (!project) {
    return (
      <div className="preview-stage preview-empty">
        <FolderGit2 size={28} className="accent-gold" />
        <p className="preview-empty-title">Hover a project to inspect preview</p>
        <p className="preview-empty-sub">
          Reads live assets from <code>./projects/&lt;project_name&gt;</code> when present.
        </p>
      </div>
    );
  }

  return (
    <div className="preview-stage preview-active" key={project.id}>
      <div className="preview-chrome">
        <span className="preview-path">{project.folderPath}</span>
        <span className="preview-badge">
          {project.source === 'git-folder' ? `GIT: ${project.gitStatus}` : 'LIVE PREVIEW'}
        </span>
      </div>

      {project.previewImage ? (
        <div className="preview-image-wrap">
          <img src={project.previewImage} alt={`${project.title} preview`} />
        </div>
      ) : (
        <div className={`preview-mockup mockup-${project.previewVariant}`}>
          {project.previewVariant === 'ai-gallery' && (
            <div className="mock-inner">
              <div className="mock-grid-thumbs">
                <div className="thumb-box t1">IMG_01.RAW</div>
                <div className="thumb-box t2">NEURAL_LUT</div>
                <div className="thumb-box t3">STUDIO_09</div>
              </div>
              <div className="mock-prompt-bar">
                <Sparkles size={13} className="accent-gold" />
                <span>prompt: &quot;cinematic obsidian lighting, 85mm editorial...&quot;</span>
              </div>
            </div>
          )}

          {project.previewVariant === 'handwriting' && (
            <div className="mock-inner">
              <div className="mock-ocr-row">
                <div className="ocr-sample">
                  <span className="ocr-box">S</span>
                  <span className="ocr-box">u</span>
                  <span className="ocr-box">m</span>
                  <span className="ocr-box">i</span>
                  <span className="ocr-box">t</span>
                </div>
                <span className="ocr-arrow">-&gt;</span>
                <div className="ocr-output">&quot;Sumit&quot; (98.4%)</div>
              </div>
              <div className="mock-pipeline-steps">
                <span>OpenCV Grayscale</span>
                <span>Thresholding</span>
                <span>Contour Crop</span>
                <span>ML Classifier</span>
              </div>
            </div>
          )}

          {project.previewVariant === 'thinknotes' && (
            <div className="mock-inner">
              <div className="mock-notes-layout">
                <div className="notes-sidebar">
                  <div className="note-pill active"># architecture</div>
                  <div className="note-pill"># ml-ops</div>
                  <div className="note-pill"># sprint-plan</div>
                </div>
                <div className="notes-editor">
                  <div className="notes-title">System Notes // v2.4</div>
                  <div className="notes-line" />
                  <div className="notes-line short" />
                  <div className="notes-line" />
                </div>
              </div>
            </div>
          )}

          {project.previewVariant === 'deepseek' && (
            <div className="mock-inner">
              <div className="mock-chat-bubble user">Explain FastAPI + Docker deployment</div>
              <div className="mock-chat-bubble ai">
                <Terminal size={12} className="accent-gold" />
                <span>Multi-stage Python 3.12 container with Uvicorn workers ready...</span>
              </div>
            </div>
          )}

          {project.previewVariant === 'custom' && (
            <div className="mock-inner">
              <div className="mock-custom-card">
                <FolderGit2 size={24} className="accent-gold" />
                <span>Detected via Git Folder Markdown</span>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="preview-details">
        <div className="preview-title-row">
          <h4>{project.title}</h4>
          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="preview-ext-link"
              aria-label={`Open ${project.title}`}
            >
              GitHub <ExternalLink size={13} />
            </a>
          )}
        </div>
        <p className="preview-desc">{project.description}</p>
        <ul className="preview-highlights">
          {project.highlights.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

interface CertPreviewProps {
  certificate: CertificateItem | null;
}

export const CertificateHoverPreview: React.FC<CertPreviewProps> = ({ certificate }) => {
  if (!certificate) {
    return (
      <div className="preview-stage preview-empty">
        <Award size={28} className="accent-gold" />
        <p className="preview-empty-title">Hover a certificate to inspect credential</p>
        <p className="preview-empty-sub">
          Reads certificate images &amp; markdown from <code>./certificates/&lt;name&gt;</code>.
        </p>
      </div>
    );
  }

  return (
    <div className="preview-stage preview-active cert-preview-stage" key={certificate.id}>
      <div className="preview-chrome">
        <span className="preview-path">{certificate.folderPath}</span>
        <span className="preview-badge">
          {certificate.source === 'git-folder' ? `GIT: ${certificate.gitStatus}` : 'VERIFIED'}
        </span>
      </div>

      {certificate.previewImage ? (
        <div className="preview-image-wrap">
          <img src={certificate.previewImage} alt={`${certificate.title} certificate`} />
        </div>
      ) : (
        <div className="cert-embossed-card">
          <div className="cert-seal-row">
            <span className="cert-issuer-badge">{certificate.issuer}</span>
            <ShieldCheck size={20} className="accent-gold" />
          </div>
          <div className="cert-certificate-of">CERTIFICATE OF COMPLETION</div>
          <h4 className="cert-embossed-title">{certificate.title}</h4>
          <div className="cert-recipient">Awarded to Sumit Upadhyay</div>
          <div className="cert-divider" />
          <div className="cert-meta-line">
            <span>{certificate.category}</span>
            <span>{certificate.credentialId || certificate.date}</span>
          </div>
        </div>
      )}

      <div className="preview-details">
        <p className="preview-desc">{certificate.description}</p>
        <div className="tag-row">
          {certificate.skills.map((skill) => (
            <span key={skill} className="luxury-tag">
              {skill}
            </span>
          ))}
        </div>
        {certificate.link && (
          <a href={certificate.link} target="_blank" rel="noreferrer" className="preview-ext-link">
            Verify Credential <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
};
