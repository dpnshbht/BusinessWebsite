import React from 'react';
import { Typography, Card, CardBody, Avatar } from "@material-tailwind/react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';

const team = [
  { name: "Sarah Jenkins", role: "CEO & Founder", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Marcus Chen", role: "CTO", image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80" },
  { name: "Aisha Patel", role: "Lead Security Architect", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
  { name: "David Kim", role: "Head of Infrastructure", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80" }
];

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-900 overflow-hidden transition-colors duration-300">
      <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
        
        <div className="lg:w-1/2">
          <Typography variant="h2" color="inherit" className="mb-6 font-bold tracking-tight text-blue-gray-900 dark:text-white">
            About TechFlow Solutions
          </Typography>
          <Typography className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
            Founded in 2018, TechFlow Solutions has been at the forefront of digital transformation for over 500 enterprises. We believe that technology should be an enabler, not an obstacle.
          </Typography>
          <Typography className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Our team of dedicated engineers, architects, and strategists work closely with you to understand your unique challenges, building tailored solutions that drive efficiency, security, and growth.
          </Typography>
          
          <div className="border-l-4 border-primary dark:border-indigo-400 pl-6 py-2">
            <Typography variant="h5" color="inherit" className="italic font-medium text-blue-gray-900 dark:text-gray-200">
              "We don't just solve IT problems; we architect business advantages."
            </Typography>
          </div>
        </div>

        <div className="lg:w-1/2 w-full max-w-sm mx-auto perspective-1000">
          <Swiper
            effect={'cards'}
            grabCursor={true}
            modules={[EffectCards, Autoplay]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            className="w-[300px] sm:w-[350px]"
          >
            {team.map((member, idx) => (
              <SwiperSlide key={idx} className="rounded-2xl">
                <Card className="h-96 w-full object-cover dark:border-none shadow-xl border border-gray-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-2xl" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <Typography variant="h4" className="font-bold">{member.name}</Typography>
                    <Typography variant="small" className="font-medium text-gray-300">{member.role}</Typography>
                  </div>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
        
      </div>
    </section>
  );
}
