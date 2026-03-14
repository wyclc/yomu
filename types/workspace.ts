import type { BaseItem } from './shared';

export type WorkspaceType = 'coworking' | 'cafe';

export interface Workspace extends BaseItem {
  type: WorkspaceType;
  price: string;
  amenities: string[];
  isSponsored: boolean;
}
