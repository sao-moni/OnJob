
import React from 'react';
export default function SectionTitle({
  eyebrow,
  title,
  description,
  action
}) {
  return (
    <div className="section-heading d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-3">
      <div>
        {eyebrow && (
          <div className="eyebrow">
            {eyebrow}
          </div>
        )}
        <h2>
          {title}
        </h2>
        {description && (
          <p className="muted-copy mb-0">
            {description}
          </p>
        )}
      </div>
      {action}

    </div>
  );
}
