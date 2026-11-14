export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  /** Path under /public or a full URL. */
  photo?: string;
  linkedin?: string;
}

/**
 * Add real team members here when you are ready. The About page shows a placeholder while this is empty.
 * Example:
 *   { name: 'Full Name', role: 'Founder', bio: 'One or two sentences.', photo: '/team/name.jpg', linkedin: 'https://...' }
 */
export const team: TeamMember[] = [];
