import { Search, MoreHorizontal } from 'lucide-react';
import type { Patient } from '../../types/patient';

interface Props {
  patients: Patient[];
  selectedName?: string;
  onSelect: (p: Patient) => void;
}

const PatientsList = ({ patients, selectedName, onSelect }: Props) => {
  return (
    <div className="flex flex-col h-full bg-white rounded-2xl py-5">
      <div className="flex justify-between items-center px-5 mb-4">
        <h2 className="text-2xl font-extrabold text-dark-navy">Patients</h2>
        <Search className="text-dark-navy w-5 h-5 cursor-pointer" />
      </div>
      
      <div className="overflow-y-auto flex-1">
        {patients.map((patient) => (
          <div
            key={patient.name}
            onClick={() => onSelect(patient)}
            className={`flex items-center justify-between px-5 py-4 cursor-pointer transition-colors ${
              selectedName === patient.name ? 'bg-primary-light' : 'hover:bg-gray-50'
            }`}
          >
            <div className="flex items-center gap-3">
              <img src={patient.profile_picture} alt="" className="w-12 h-12 rounded-full" />
              <div>
                <p className="text-sm font-bold text-dark-navy">{patient.name}</p>
                <p className="text-sm text-gray-text">{patient.gender}, {patient.age}</p>
              </div>
            </div>
            <MoreHorizontal className="text-dark-navy w-5 h-5" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PatientsList;