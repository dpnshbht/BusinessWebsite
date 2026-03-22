import React, { useState } from 'react';
import { Typography, Card, CardHeader, CardBody, Button } from "@material-tailwind/react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Cybersecurity", "Cloud", "Automation"];

const projects = [
  { id: 1, title: "FinSecure Portal", category: "Cybersecurity", image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80", metric: "Zero breaches in 2 years" },
  { id: 2, title: "Global ERP Sync", category: "Automation", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80", metric: "Reduced manual input by 80%" },
  { id: 3, title: "ScaleTech AWS", category: "Cloud", image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80", metric: "40% cost reduction" },
  { id: 4, title: "HealthData Protect", category: "Cybersecurity", image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80", metric: "HIPAA Certified Architecture" },
  { id: 5, title: "Retail API Bridge", category: "Automation", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80", metric: "10x faster inventory sync" },
  { id: 6, title: "Legacy Server Move", category: "Cloud", image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80", metric: "Zero downtime migration" },
];

export function Portfolio() {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <Typography variant="h2" color="inherit" className="text-center mb-8 font-bold tracking-tight text-blue-gray-900 dark:text-white">
          Our Impact
        </Typography>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(cat => (
            <Button
              key={cat}
              variant={filter === cat ? "gradient" : "outlined"}
              color="indigo"
              className="rounded-full dark:text-gray-200 dark:border-gray-700"
              onClick={() => setFilter(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="mt-6 w-full rounded-2xl overflow-hidden group cursor-pointer shadow-[0_15px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.25)] transition-all dark:bg-gray-800 dark:border-none border border-gray-100">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                      <Typography variant="h5" color="white" className="font-bold">
                        {project.metric}
                      </Typography>
                    </div>
                  </div>
                  <CardBody>
                    <Typography variant="small" color="indigo" className="mb-2 font-bold uppercase dark:text-indigo-400">
                      {project.category}
                    </Typography>
                    <Typography variant="h5" color="inherit" className="mb-2 text-blue-gray-900 dark:text-gray-100">
                      {project.title}
                    </Typography>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
