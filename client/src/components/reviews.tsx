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
    <div className="py-20 bg-gradient-to-br from-ocean-50 to-sky-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Cosa Dicono i Nostri Ospiti</h2>
            <p className="text-xl text-gray-600">Le recensioni di chi ha già vissuto l'esperienza Casa Vacanze Giada</p>
          </div>
        </ScrollReveal>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ScrollReveal key={review.id} delay={index * 0.2}>
              <div className="bg-white p-8 rounded-2xl shadow-lg">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-400 mr-2">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" />
                    ))}
                  </div>
                  <span className="text-gray-600 text-sm">{review.rating}.0</span>
                </div>
                
                <p className="text-gray-700 mb-6 italic">"{review.text}"</p>
                
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-ocean-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-ocean-600 font-semibold">{review.initials}</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.name}</h4>
                    <p className="text-gray-600 text-sm">{review.location}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}
