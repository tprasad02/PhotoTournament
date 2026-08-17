export type TournamentStatus = 'draft' | 'ready' | 'active' | 'completed' | 'cancelled';
export type GroupStatus = 'pending' | 'active' | 'completed' | 'needsReview';
export type BattleChoice = 'left' | 'right' | 'both' | 'neither';

export type TournamentPhoto = {
  assetId: string;
  uri: string;
  width: number;
  height: number;
  createdAt: number | null;
};

export type PhotoGroup = {
  id: string;
  photoIds: string[];
  cursor: number;
  incumbentId: string | null;
  keeperIds: string[];
  nonKeeperIds: string[];
  status: GroupStatus;
};

export type DecisionEvent = {
  id: string;
  groupId: string;
  createdAt: number;
  choice: BattleChoice;
  incumbentId: string;
  challengerId: string;
  priorCursor: number;
  priorIncumbentId: string | null;
  keeperIdsAdded: string[];
  keeperIdsRemoved: string[];
  nonKeeperIdsAdded: string[];
  nonKeeperIdsRemoved: string[];
  priorGroupStatus: GroupStatus;
};

export type Tournament = {
  id: string;
  status: TournamentStatus;
  photoIds: string[];
  groups: PhotoGroup[];
  decisions: DecisionEvent[];
  createdAt: number;
  completedAt: number | null;
};
