export interface UserProfile {
  id: string;
  username: string;
  usernameSlug?: string;
  displayName: string;
  avatarUrl: string | null;
  bannerUrl: string | null;
  bio: string;
  followersCount: number;
  followingCount: number;
  postsCount?: number;
  isVerified: boolean;
  isPremium?: boolean;
  isPrivate: boolean;
  prefix: string | null;
  isFollowing?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateProfileRequest {
  displayName: string;
  bio: string;
  isPrivate: boolean;
}


