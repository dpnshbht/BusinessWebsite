import React from 'react';
import { Typography, Input, Textarea, Button } from "@material-tailwind/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormValues>({
    resolver: zodResolver(formSchema)
  });

  const onSubmit = (data: FormValues) => {
    console.log(data);
    toast.success("Message sent successfully! We will get back to you soon.");
    reset();
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
      <div className="container mx-auto px-4 z-10 relative">
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 border border-transparent dark:border-gray-700 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.2)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.3)] transition-all overflow-hidden flex flex-col md:flex-row">
          
          <div className="md:w-1/2 p-10 bg-primary text-white">
            <Typography variant="h3" color="white" className="mb-4 font-bold">
              Let's Talk
            </Typography>
            <Typography variant="lead" color="white" className="mb-8 opacity-80 text-sm">
              Ready to transform your IT infrastructure? Fill out the form and our experts will reach out to schedule a free consultation.
            </Typography>
            
            <div className="space-y-6 text-sm">
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">📍</span>
                <p>123 Tech Lane, San Francisco, CA 94105</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">📞</span>
                <p>+1 (800) 555-0199</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">✉️</span>
                <p>hello@techflow.solutions</p>
              </div>
            </div>
            
            <div className="mt-12 h-48 w-full rounded-xl overflow-hidden shadow-inner">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d100939.98555098464!2d-122.5076401!3d37.757815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80859a6d00690021%3A0x4a501367f076adff!2sSan%20Francisco%2C%20CA!5e0!3m2!1sen!2sus!4v1652418047900!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="md:w-1/2 p-10">
            <Typography variant="h4" color="inherit" className="mb-8 font-bold text-blue-gray-900 dark:text-white">
              Send a Message
            </Typography>
            
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
              <div>
                <Input size="lg" label="Your Name" color="indigo" className="dark:text-white" {...register("name")} error={!!errors.name} />
                {errors.name && <Typography variant="small" color="red" className="mt-1 text-xs">{errors.name.message}</Typography>}
              </div>

              <div>
                <Input size="lg" label="Email Address" type="email" color="indigo" className="dark:text-white" {...register("email")} error={!!errors.email} />
                {errors.email && <Typography variant="small" color="red" className="mt-1 text-xs">{errors.email.message}</Typography>}
              </div>

              <div>
                <Textarea size="lg" label="Message" rows={5} color="indigo" className="dark:text-white" {...register("message")} error={!!errors.message} />
                {errors.message && <Typography variant="small" color="red" className="mt-1 text-xs">{errors.message.message}</Typography>}
              </div>

              <Button type="submit" size="lg" color="indigo" className="mt-4 rounded-full shadow-md hover:shadow-lg bg-primary">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
