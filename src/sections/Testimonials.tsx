import React from 'react';
import { Typography, Card, CardBody, Avatar, Rating } from "@material-tailwind/react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Michael Roberts",
    company: "Global Logistics Inc.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80",
    text: "TechFlow entirely revamped our legacy systems. Their API automation saved us hundreds of hours each month. Absolutely game-changing.",
    rating: 5,
  },
  {
    name: "Emily Davis",
    company: "FinTech Setup",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
    text: "The cybersecurity audit revealed vulnerabilities we didn't even know existed. They quickly patched everything and implemented robust monitoring.",
    rating: 5,
  },
  {
    name: "Robert Chang",
    company: "Healthcare Plus",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    text: "Migrating to AWS seemed daunting, but TechFlow's team handled it flawlessly with zero downtime for our portal. Highly recommended.",
    rating: 4,
  },
  {
    name: "Sarah Jenkins",
    company: "EduTech Solutions",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    text: "Their strategic IT consulting aligned perfectly with our business goals for the next 5 years. A truly spectacular partner.",
    rating: 5,
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <Typography variant="h2" color="inherit" className="text-center mb-16 font-bold tracking-tight text-blue-gray-900 dark:text-white">
          What Our Clients Say
        </Typography>

        <div className="columns-1 md:columns-2 lg:columns-2 gap-8 space-y-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="break-inside-avoid"
            >
              <Card className="rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.25)] border border-gray-100 dark:border-gray-800 transition-shadow bg-white dark:bg-gray-800 pb-2">
                <CardBody>
                  <Rating value={t.rating} readonly className="mb-4 text-amber-500" />
                  <Typography variant="h6" color="inherit" className="mb-6 font-medium leading-relaxed italic text-blue-gray-900 dark:text-gray-200">
                    "{t.text}"
                  </Typography>
                  <div className="flex items-center gap-4 mt-6">
                    <Avatar src={t.image} alt={t.name} size="md" variant="circular" className="border-2 border-indigo-100 dark:border-indigo-900/50" />
                    <div>
                      <Typography variant="h6" color="inherit" className="leading-none text-blue-gray-900 dark:text-gray-100">
                        {t.name}
                      </Typography>
                      <Typography variant="small" color="inherit" className="font-normal mt-1 text-gray-500 dark:text-gray-400">
                        {t.company}
                      </Typography>
                    </div>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
