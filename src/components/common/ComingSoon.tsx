import { Clock3 } from 'lucide-react';

interface ComingSoonProps {
  title: string;
  description?: string;
}

const ComingSoon = ({
  title,
  description = 'This section is currently under construction. Check back soon for updates.',
}: ComingSoonProps) => {
  return (
    <section className="min-h-[60vh] rounded-3xl border border-[#DCE3E7] bg-white p-6 md:p-10 flex items-center justify-center">
      <div className="max-w-xl text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF7F5] text-[#0E5D63]">
          <Clock3 size={26} />
        </div>
        <h1 className="text-2xl md:text-3xl font-extrabold text-dark-navy">{title}</h1>
        <p className="mt-3 text-sm md:text-base text-gray-text leading-6">{description}</p>
      </div>
    </section>
  );
};

export default ComingSoon;
