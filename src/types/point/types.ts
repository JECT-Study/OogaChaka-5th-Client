export type PointBalance = {
  balance: number;
};

export type PointHistoryType = 'ALL' | 'EARN' | 'SPEND';

export type PointReferenceType = 'TASK' | 'CHARACTER' | 'MARKET';

export type PointHistoryItem = {
  pointHistoryId: number;
  amount: number;
  reason: string;
  referenceType: PointReferenceType | string;
  referenceId: number | null;
  afterPoint: number;
  createdAt: string;
};

export type PointHistoryPage = {
  balance: number;
  items: PointHistoryItem[];
  page: number;
  size: number;
  totalElements: number;
};

export type PointHistoryParams = {
  page?: number;
  size?: number;
  type?: PointHistoryType;
  from?: string;
  to?: string;
};
