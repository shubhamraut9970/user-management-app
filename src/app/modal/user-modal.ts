export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: {
    name: string;
  };
  address: {
    city: string;
    street?: string;
    suite?: string;
    zipcode?: string;
  };
 status?: 'ACTIVE' | 'INACTIVE'; 
}
