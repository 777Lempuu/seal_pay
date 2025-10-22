import { Car, GraduationCap, Heart, Home, ChevronRight } from 'lucide-react';

const services = [
  {
    id: 1,
    icon: Car,
    title: 'Vehicle Services',
    description: 'Registration, permits & fines',
    color: 'from-red-500 to-red-600',
    pending: 2
  },
  {
    id: 2,
    icon: GraduationCap,
    title: 'Education',
    description: 'School fees & certificates',
    color: 'from-blue-500 to-blue-600',
    pending: 0
  },
  {
    id: 3,
    icon: Heart,
    title: 'Healthcare',
    description: 'Medical bills & insurance',
    color: 'from-pink-500 to-pink-600',
    pending: 1
  },
  {
    id: 4,
    icon: Home,
    title: 'Housing',
    description: 'Property & municipal services',
    color: 'from-teal-500 to-teal-600',
    pending: 0
  },
];

export const ServiceCards = () => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Government Services</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <button
              key={service.id}
              className="relative bg-gradient-to-br text-white rounded-xl p-4 overflow-hidden group hover:shadow-lg transition-all"
              style={{
                background: `linear-gradient(135deg, var(--tw-gradient-stops))`,
              }}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} transition-transform group-hover:scale-105`}></div>

              <div className="relative flex items-start justify-between">
                <div className="flex-1">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center mb-3 backdrop-blur-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-semibold mb-1">{service.title}</h4>
                  <p className="text-xs text-white text-opacity-90">{service.description}</p>

                  {service.pending > 0 && (
                    <div className="mt-3 inline-flex items-center gap-1 bg-white bg-opacity-20 px-2 py-1 rounded-full backdrop-blur-sm">
                      <span className="text-xs font-medium">{service.pending} pending</span>
                    </div>
                  )}
                </div>

                <ChevronRight className="w-5 h-5 opacity-70 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
