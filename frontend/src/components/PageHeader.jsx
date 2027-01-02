
import React from 'react';

export default function PageHeader({
  eyebrow = 'WORKORA CAREERS',
  title,
  description
}) {
  return (
    <section className="page-header">
      <div className="container">

        <div className="eyebrow">
          {eyebrow}
        </div>

        <h1>
          {title}
        </h1>

        <p>
          {description}
        </p>

      </div>
    </section>
  );
}
