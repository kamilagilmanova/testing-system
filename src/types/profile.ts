export interface StudyDirection {
  id: string;
  group: string;
  course: string;
  direction: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  url: string;
  organizationBadge?: string;
  directions: StudyDirection[];
}
