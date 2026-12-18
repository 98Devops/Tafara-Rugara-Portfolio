import { documents } from '@/data/site';

export function DownloadLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? 'document-links compact' : 'document-links'}>
      {Object.entries(documents).map(([key, doc]) => (
        <a
          key={key}
          href={doc.href}
          download={doc.filename}
          className={compact ? undefined : 'document-link'}
        >
          {compact ? (
            doc.label
          ) : (
            <>
              <strong>{doc.label}</strong>
              <small>{doc.detail}</small>
            </>
          )}
        </a>
      ))}
    </div>
  );
}
