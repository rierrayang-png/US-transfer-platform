export interface University {
  id: string;
  name: string;
  state: string;
  min_gpa: number;
  type: string | null;
  accepts_transfer: boolean;
  intl_transfer: boolean;
  transfer_url: string | null;
}
