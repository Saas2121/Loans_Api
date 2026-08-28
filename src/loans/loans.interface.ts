export interface Loans {
  id: number;
  student: string;
  equipment: string;
  status: StatusLoan;
}

export type StatusLoan = 'borrowed' | 'returned';
