import type { DiagnosticList as ListType } from '../../types/patient';

const DiagnosticList = ({ list }: { list: ListType[] }) => {
  return (
    <div className="bg-white rounded-2xl p-5">
      <h2 className="text-2xl font-extrabold text-dark-navy mb-6">Diagnostic List</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-50 rounded-full text-sm font-bold text-dark-navy">
            <tr>
              <th className="p-4 rounded-l-3xl">Problem/Diagnosis</th>
              <th className="p-4">Description</th>
              <th className="p-4 rounded-r-3xl">Status</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {list.map((item, i) => (
              <tr key={i} className="border-b border-gray-100 last:border-0">
                <td className="p-4 text-dark-navy">{item.name}</td>
                <td className="p-4 text-gray-text">{item.description}</td>
                <td className="p-4 text-dark-navy">{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DiagnosticList;