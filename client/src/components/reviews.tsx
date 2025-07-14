import { Star, User } from "lucide-react";
import { ScrollReveal } from "./scroll-reveal";

const reviews = [
  {
    id: 1,
    name: "Marco Rossi",
    location: "Milano",
    rating: 5,
    text: "Un soggiorno fantastico! La casa è moderna, pulita e la vista sul mare è semplicemente mozzafiato. Torneremo sicuramente!",
    initials: "MR"
  },
  {
    id: 2,
    name: "Laura Bianchi",
    location: "Roma",
    rating: 5,
    text: "Posizione perfetta a Reggio Calabria, servizio eccellente e tutti i comfort necessari. Consigliatissimo per una vacanza rilassante.",
    initials: "LB"
  },
  {
    id: 3,
    name: "Andrea Greco",
    location: "Napoli",
    rating: 5,
    text: "Esperienza indimenticabile! Casa Vacanze Giada offre il perfetto equilibrio tra comfort moderno e atmosfera mediterranea.",
    initials: "AG"
  }
];

export function Reviews() {
  return (
    <div className="py-20 bg-gradient-to-br from-ocean-50 via-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-40 right-10 w-56 h-56 bg-gradient-to-br from-ocean-200 to-blue-300 rounded-full blur-3xl animate-float-reverse"></div>
        <div className="absolute bottom-40 left-10 w-32 h-32 bg-gradient-to-br from-cyan-200 to-ocean-300 rounded-full blur-2xl animate-float-slow"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal>
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-ocean-500 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium mb-4">
              ⭐ Recensioni 5 Stelle
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 via-ocean-800 to-gray-900 bg-clip-text text-transparent mb-4">
              Cosa Dicono i Nostri Ospiti
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Le recensioni di chi ha già vissuto l'esperienza Casa Vacanze Giada
            </p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ScrollReveal key={review.id} delay={index * 0.2}>
              <div className="bg-gradient-to-br from-white to-blue-50/50 p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 backdrop-blur-sm group">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" className="drop-shadow-sm" />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm font-medium">{review.rating}.0</span>
                </div>
                
                <p className="text-gray-700 mb-6 italic leading-relaxed">"{review.text}"</p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-ocean-500 to-blue-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
                    <span className="text-white font-semibold">{review.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <p className="text-gray-600 text-sm">{review.location}</p>
                  </div>
                </div>
                
                {/* Decorative element */}
                <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-ocean-300/20 to-blue-400/20 rounded-full blur-md group-hover:scale-150 transition-transform duration-500"></div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
