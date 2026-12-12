// Publication controls. Flip these only when the owner has approved real content.
// Experience: needs approved professional biographies or representative experience.
// Insights: needs at least one approved article in articles.js.

import { articles } from './articles.js';
import { projects } from './projects.js';

export const publication = {
  experience: false, // set to true ONLY after approvals; also add entries to projects.js
  insights: articles.some((a) => a.published), // automatic: true once an approved article exists
};

export const isExperiencePublished = () => publication.experience && projects.some((p) => p.approved);
export const isInsightsPublished = () => publication.insights;
