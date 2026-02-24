// frontend/src/types/appointment.ts
export interface AppointmentRequest {
  id?: string;
  customerName: string;
  vehicleInfo: string; // e.g., "2018 Toyota Camry"
  serviceType: 'Mechanical' | 'Body Work';
  description: string;
  preferredDate: string;
  status: 'Pending' | 'Confirmed' | 'Completed';
}