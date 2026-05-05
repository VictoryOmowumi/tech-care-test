import { Download } from 'lucide-react';

const LabResults = ({ labs }: { labs: string[] }) => {
  return (
    <div className="bg-white rounded-2xl p-5 ">
      <h2 className="text-2xl font-extrabold text-dark-navy mb-4">Lab Results</h2>
      <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
        {labs.map((lab, i) => (
          <div key={i} className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg group cursor-pointer">
            <span className="text-sm font-medium text-dark-navy">{lab}</span>
            <Download size={18} className="text-dark-navy opacity-60 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default LabResults;