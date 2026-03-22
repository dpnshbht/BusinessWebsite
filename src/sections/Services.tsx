import React, { useState } from 'react';
import { Typography, Card, CardBody, Accordion, AccordionHeader, AccordionBody } from "@material-tailwind/react";
import { ShieldCheckIcon, CloudArrowUpIcon, CodeBracketSquareIcon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";

const services = [
  {
    id: 1,
    title: "Cybersecurity",
    icon: <ShieldCheckIcon className="w-12 h-12 text-primary" />,
    desc: "Protecting your digital assets with enterprise-grade security protocols.",
    details: "We offer penetration testing, comprehensive vulnerability assessments, and 24/7 security monitoring to ensure your data stays secure against modern threats."
  },
  {
    id: 2,
    title: "Cloud Migration",
    icon: <CloudArrowUpIcon className="w-12 h-12 text-primary" />,
    desc: "Seamless transition to scalable cloud infrastructures.",
    details: "Our cloud experts help you move from legacy on-premise servers to AWS, Azure, or GCP with zero downtime, optimizing costs and improving reliability."
  },
  {
    id: 3,
    title: "API Automation",
    icon: <CodeBracketSquareIcon className="w-12 h-12 text-primary" />,
    desc: "Streamlining workflows across your software stack.",
    details: "We build custom middleware and API integrations to automate data flow between your CRM, ERP, and internal tools, saving hundreds of manual hours."
  }
];

export function Services() {
  const [open, setOpen] = useState(0);

  const handleOpen = (value: number) => setOpen(open === value ? 0 : value);

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <Typography variant="h2" color="inherit" className="text-center mb-12 font-bold tracking-tight text-blue-gray-900 dark:text-white">
          Our Services
        </Typography>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Card className="h-full bg-white shadow-[0_15px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.25)] dark:hover:shadow-indigo-500/10 transition-all duration-300 transform hover:-translate-y-2 group rounded-2xl overflow-hidden cursor-pointer dark:bg-gray-800 border border-transparent dark:border-gray-700">
                <CardBody className="p-8">
                  <div className="mb-6 bg-indigo-50 dark:bg-indigo-900/30 w-20 h-20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                  <Typography variant="h4" color="inherit" className="mb-4 text-blue-gray-900 dark:text-gray-100">
                    {service.title}
                  </Typography>
                  <Typography className="mb-6 font-normal text-gray-600 dark:text-gray-400">
                    {service.desc}
                  </Typography>

                  <Accordion open={open === service.id}>
                    <AccordionHeader onClick={() => handleOpen(service.id)} className="text-sm border-b-0 text-primary dark:text-indigo-400 py-2 hover:text-indigo-900 dark:hover:text-indigo-300 transition-colors">
                      Learn More
                    </AccordionHeader>
                    <AccordionBody className="text-gray-600 dark:text-gray-400 pt-0 text-sm font-normal">
                      {service.details}
                    </AccordionBody>
                  </Accordion>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
