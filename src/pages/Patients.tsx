import { useEffect, useState } from 'react';
import { fetchPatients } from '../services/patientService';
import type { Patient } from '../types/patient';

// Component Imports
import PatientsList from '../components/patients/PatientsList';
import DiagnosisHistory from '../components/patients/DiagnosisHistory';
import DiagnosticList from '../components/patients/DiagnosticList';
import PatientProfile from '../components/patients/PatientProfile';
import LabResults from '../components/patients/LabResults';
import PatientsPageSkeleton from '../components/patients/PatientsPageSkeleton';

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchPatients();
        setPatients(data);
        const jessica = data.find(p => p.name === "Jessica Taylor");
        setSelectedPatient(jessica || data[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  if (loading) return <PatientsPageSkeleton />;

  return (
    <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr_320px] gap-4 md:gap-6 max-w-400 mx-auto h-full">
      
      {/* Left Column: List of Patients */}
      <section className="bg-white rounded-2xl overflow-y-auto">
        <PatientsList 
          patients={patients} 
          selectedName={selectedPatient?.name} 
          onSelect={setSelectedPatient} 
        />
      </section>

      {/* Middle Column: Detailed Health Stats */}
      <section className="space-y-6 overflow-y-auto scrollbar-hide">
        <DiagnosisHistory history={selectedPatient?.diagnosis_history || []} />
        <DiagnosticList list={selectedPatient?.diagnostic_list || []} />
      </section>

      {/* Right Column: Profile & Labs */}
      <section className="space-y-6 overflow-y-auto scrollbar-hide">
        <PatientProfile patient={selectedPatient} />
        <LabResults labs={selectedPatient?.lab_results || []} />
      </section>

    </div>
  );
};

export default Patients;