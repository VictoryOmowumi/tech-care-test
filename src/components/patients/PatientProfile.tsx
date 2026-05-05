import type { Patient } from '../../types/patient';
import { Calendar, User, Phone, ShieldCheck } from 'lucide-react';

import type { LucideIcon } from 'lucide-react';

interface InfoRowProps {
  icon: LucideIcon;
  label: string;
  value: string;
}

const InfoRow = ({ icon: Icon, label, value }: InfoRowProps) => (
  <div className="flex items-center gap-4">
    <div className="p-3 bg-gray-100 rounded-full text-dark-navy">
      <Icon size={20} />
    </div>
    <div>
      <p className="text-xs text-gray-text font-medium uppercase tracking-wider">{label}</p>
      <p className="text-sm font-bold text-dark-navy">{value}</p>
    </div>
  </div>
);

const PatientProfile = ({ patient }: { patient: Patient | null }) => {
  if (!patient) return null;

  return (
    <div className="bg-white rounded-2xl p-6 text-center">
      <img src={patient.profile_picture} alt="" className="w-48 h-48 rounded-full object-contain mx-auto mb-6" />
      <h2 className="text-2xl font-extrabold text-dark-navy mb-8">{patient.name}</h2>
      
      <div className="text-left space-y-6 mb-10">
        <InfoRow icon={Calendar} label="Date Of Birth" value={patient.date_of_birth} />
        <InfoRow icon={User} label="Gender" value={patient.gender} />
        <InfoRow icon={Phone} label="Contact Info." value={patient.phone_number} />
        <InfoRow icon={Phone} label="Emergency Contacts" value={patient.emergency_contact} />
        <InfoRow icon={ShieldCheck} label="Insurance Provider" value={patient.insurance_type} />
      </div>

      <button className="w-full bg-primary py-3 rounded-full font-bold text-dark-navy transition-transform active:scale-95">
        Show All Information
      </button>
    </div>
  );
};

export default PatientProfile;