/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  joinedAt: string;
  openaiKey?: string;
  removebgKey?: string;
  cloudinaryCloudName?: string;
  cloudinaryApiKey?: string;
  avatarUrl: string;
}

export interface ThumbnailTextLayer {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
  fontFamily: string;
  align: 'left' | 'center' | 'right';
  fontWeight: string;
  strokeColor?: string;
  strokeWidth?: number;
}

export interface ThumbnailTemplate {
  id: string;
  name: string;
  category: 'Tech' | 'Gaming' | 'Vlog' | 'Finance' | 'Education';
  bgGrad: string;
  textColor: string;
  layers: ThumbnailTextLayer[];
}

export interface SavedProject {
  id: string;
  name: string;
  type: 'thumbnail' | 'background' | 'caption';
  createdAt: string;
  previewUrl: string; // Base64 or objectUrl
  assetDetails?: string; // Text prompt or file name
}

export interface SubtitleWord {
  word: string;
  start: number; // in seconds
  end: number; // in seconds
}

export interface SubtitleSegment {
  id: string;
  text: string;
  start: number; // in seconds
  end: number; // in seconds
  words?: SubtitleWord[];
}

export interface CaptionStyle {
  id: string;
  name: string;
  fontFamily: string;
  fontSize: number;
  textColor: string;
  strokeColor: string;
  strokeSize: number;
  backgroundColor: string;
  uppercase: boolean;
  highlightColor: string;
  animationPattern: 'bounce' | 'reveal' | 'static' | 'fade-in';
}

export interface Announcement {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  isActive: boolean;
}

export interface WebsiteSettings {
  siteName: string;
  siteDescription: string;
  supportEmail: string;
  maintenanceMode: boolean;
  allowedUploadSizeMb: number;
}

export interface AdminSystemStats {
  totalUsers: number;
  projectsCreated: number;
  activeUsers24h: number;
  pageViews: number;
  authGatewayStatus: boolean;
}

