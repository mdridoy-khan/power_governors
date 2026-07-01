export interface Transaction {
  id: number;
  description: string;
  account: string;
  category: string;
  amount: number | string;
  date: Date;
  code: string;
  name: string;
  chart_type: string;
  transaction_type?: string;
  notes?: string;
  items?: Transaction[];
  status?: boolean;
}

export interface Chart {
  id: number;
  name: string;
  description: string;
  type: string;
  code: string;
}
