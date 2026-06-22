import FadeIn from "../animations/FadeIn";

export default function TeamCard({ member, index = 0 }) {
  return (
    <FadeIn delay={index * 0.1}>
      <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-square overflow-hidden bg-gray-100">
          <img
            src={member.photo}
            alt={member.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="p-6">
          <h3 className="text-lg font-bold text-text mb-1">{member.name}</h3>
          <p className="text-sm font-semibold text-secondary mb-3">
            {member.position}
          </p>
          <p className="text-sm text-text/70 leading-relaxed">{member.bio}</p>
        </div>
      </div>
    </FadeIn>
  );
}
