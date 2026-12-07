import { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Loader2, MapPin, Phone, Mail, Instagram, Facebook, X, Menu, ChevronLeft, ChevronRight } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Sheet, SheetContent, SheetClose, SheetTrigger } from "@/components/ui/sheet";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

import logo from "@assets/46949ce0-cd4e-422e-9a9c-686f17436333_copy_copy_1783344356068.png";
import licensedRepairerLogo from "@assets/licensed_repairer_logo_nobg.png";
import cv8_1 from "@assets/CV8_Monaro_(1)_1783345538890.JPG";
import cv8_2 from "@assets/CV8_Monaro_(2)_1783345538890.JPG";
import cv8_3 from "@assets/CV8_Monaro_(3)_1783345538890.JPG";
import cv8_4 from "@assets/CV8_Monaro_(4)_1783345538891.JPG";

import vy_ss_1 from "@assets/VY_SS_(1)_1783345561220.JPG";
import vy_ss_2 from "@assets/VY_SS_(2)_1783345561220.JPG";
import vy_ss_3 from "@assets/VY_SS_(3)_1783345561220.JPG";
import vy_ss_4 from "@assets/VY_SS_(4)_1783345561220.JPG";
import vy_ss_5 from "@assets/VY_SS_(5)_1783345561220.JPG";
import vy_ss_6 from "@assets/VY_SS_(6)_1783345561220.JPG";

import ve_ss_1 from "@assets/0f189fb6-1539-41ca-b3ba-cee723926515.jpg";
import ve_ss_2 from "@assets/VE_SS_(2)_1783345581193.JPG";
import ve_ss_3 from "@assets/VE_SS_(3)_1783345581193.JPG";
import ve_ss_4 from "@assets/VE_SS_(4)_1783345581193.JPG";

import hsv_1 from "@assets/VE_HSV_Seats_(1)_1783345598277.JPG";
import hsv_2 from "@assets/VE_HSV_Seats_(2)_1783345598277.JPG";
import hsv_3 from "@assets/VE_HSV_Seats_(3)_1783345598277.JPG";

import wm_caprice_exterior from "@assets/3c7bf5d6-2c6b-407d-a906-3889870bee7d.jpg";
import wm_caprice_front from "@assets/d30d4885-7ea6-4020-8335-677d42bad7f4.jpg";
import wm_caprice_stitching from "@assets/7d341620-c846-4589-a3cf-b7f1fc22f9b3.jpg";
import wm_caprice_door from "@assets/99c5683b-4bc6-4fdf-bd89-e59dcdc28f32.jpg";
import wm_caprice_rear_side from "@assets/76541067-3098-40b9-888a-9a09fa3ccb66.jpg";
import wm_caprice_rear from "@assets/e73ec60f-c029-4f2e-88de-bea36a08e5fe.jpg";

import supra_1 from "@assets/MK4_Supra_Starlights_(3)_1783350982068.jpg";
import supra_2 from "@assets/MK4_Supra_Starlights_(1)_1783350982068.JPG";
import supra_3 from "@assets/MK4_Supra_Starlights_(4)_1783350982068.JPG";
import supra_4 from "@assets/MK4_Supra_Starlights_(2)_1783350982068.JPG";


const formSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  email: z.string().trim().min(1, "Please enter a valid email address").email("Please enter a valid email address").max(320),
  phone: z.string().max(50).optional().nullable(),
  vehicle: z.string().max(200).optional().nullable(),
  message: z.string().min(1, "Message is required").max(5000),
});

type FormValues = z.infer<typeof formSchema>;

export default function Home() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [enquiryImages, setEnquiryImages] = useState<File[]>([]);
  const [imageInputKey, setImageInputKey] = useState(0);
const [activeGallery, setActiveGallery] = useState<{
  projectIndex: number;
  imageIndex: number;
} | null>(null);
  const [openService, setOpenService] = useState<number | null>(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const BASIN_ENDPOINT = "https://usebasin.com/f/5507c3341084";

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      vehicle: "",
      message: "",
    },
  });

  async function onSubmit(data: FormValues) {
    setSubmitting(true);
    try {
      const fields = {
        name: data.name,
        email: data.email,
        phone: data.phone || "",
        vehicle: data.vehicle || "",
        message: data.message,
      };
      const hasImages = enquiryImages.length > 0;
      const body = new FormData();
      {
        Object.entries(fields).forEach(([key, value]) => body.append(key, value));
        enquiryImages.forEach((file) => body.append("attachments", file, file.name));
      }
      const res = await fetch(BASIN_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body,
      });
      if (!res.ok) {
        const response = await res.json().catch(() => null);
        const details = response?.errors?.map((error: { message?: string }) => error.message).filter(Boolean).join(" ");
        throw new Error(details || (hasImages
          ? "Photo upload failed. Check your Basin form attachment settings."
          : "Form submission failed. Please try again."));
      }
      toast({ title: "Enquiry Sent", description: "Thanks for reaching out. We'll be in touch soon." });
      form.reset();
      setEnquiryImages([]);
      setImageInputKey((key) => key + 1);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Failed to send enquiry",
        description: error instanceof Error ? error.message : "Please try again later.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  const projects = [
    {
      title: "Holden CV8 Monaro",
      desc: "Black diamond-stitch leather retrim",
      images: [cv8_1, cv8_2, cv8_3, cv8_4],
    },
    {
      title: "Holden VY SS Ute",
      desc: "Cream/tan diamond-stitch leather retrim",
      images: [vy_ss_5, vy_ss_1, vy_ss_2, vy_ss_3, vy_ss_4, vy_ss_6],
    },
    {
      title: "Holden VE SS Ute",
      desc: "Grey diamond-stitch fabric/suede retrim",
      images: [ve_ss_1, ve_ss_2, ve_ss_3, ve_ss_4],
    },
    {
      title: "WM Caprice",
      desc: "Black diamond stitched leather full retrim",
      images: [wm_caprice_exterior, wm_caprice_front, wm_caprice_stitching, wm_caprice_door, wm_caprice_rear_side, wm_caprice_rear],
    },
    {
      title: "HSV Custom Seats",
      desc: "Black leather/suede with embroidered HSV lion badges",
      images: [hsv_1, hsv_2, hsv_3],
    },
    {
      title: "MK4 Supra Starlight",
      desc: "Alcantara wrapped headlining with 1000 starlight kit installed",
      images: [supra_1, supra_2, supra_3, supra_4],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
      {/* Header */}
      <header className="absolute top-0 w-full z-50 p-6 md:p-8 flex justify-between items-center">
        <div className="hidden md:block md:w-72 lg:w-80 self-start">
          <img src={logo} alt="Ace Automotive Trimming" className="w-full h-auto object-contain brightness-0 invert" />
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase text-muted-foreground">
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
        </div>

        <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="md:hidden w-11 h-11 flex items-center justify-center text-white"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-zinc-950 border-border w-3/4 sm:max-w-xs flex flex-col">
            <div className="flex flex-col gap-8 mt-16 text-lg font-medium tracking-widest uppercase text-muted-foreground">
              <SheetClose asChild>
                <a href="#services" className="hover:text-primary transition-colors">Services</a>
              </SheetClose>
              <SheetClose asChild>
                <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
              </SheetClose>
              <SheetClose asChild>
                <a href="#about" className="hover:text-primary transition-colors">About</a>
              </SheetClose>
              <SheetClose asChild>
                <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              </SheetClose>
            </div>
          </SheetContent>
        </Sheet>
      </header>

      {/* Hero */}
      <section className="relative min-h-[95vh] flex items-center justify-center pt-32 pb-12 overflow-hidden border-b border-border">
        {/* Background dark overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-800/30 via-background to-background z-0" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 z-0 mix-blend-overlay" />
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute inset-0 m-auto w-[70vw] max-w-none opacity-[0.05] brightness-0 invert pointer-events-none select-none z-0"
        />


{/* Large white ACE logo at top of mobile hero */}
<div className="absolute top-3 left-0 right-0 z-20 flex justify-center pointer-events-none md:hidden">
  <img
    src={logo}
    alt="Ace Automotive Trimming"
    className="w-[72vw] max-w-[300px] h-auto object-contain brightness-0 invert"
  />
</div>
<div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center max-w-4xl pt-28 sm:pt-32 md:pt-0">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter uppercase leading-[0.9] text-white">
            Stitched<br/><span className="text-primary">To Last.</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl font-light">
            Premium automotive trimming, custom interiors, and restoration. 
            Attention to detail meeting hand-stitched perfection in Wangara, WA.
          </p>
          <div className="mt-9 flex flex-col items-center text-center" aria-label="Opening announcement">
            <div className="inline-flex flex-col items-center border-y border-primary/50 px-7 py-4 -rotate-2">
              <p className="text-primary text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-[0.16em] leading-tight">
                Opening 2027
              </p>
              <p className="mt-2 text-xs sm:text-sm md:text-base text-white/80 font-medium tracking-wide">
                Undergoing renovations, Enquiries open now
              </p>
            </div>
          </div>
          <div className="mt-9 flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="inline-flex h-12 items-center justify-center bg-primary text-primary-foreground px-8 text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors">
              Enquire Now
            </a>
            <a href="#projects" className="inline-flex h-12 items-center justify-center border border-border bg-transparent text-foreground px-8 text-sm font-bold uppercase tracking-widest hover:border-primary hover:text-primary transition-colors">
              View Work
            </a>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 bg-zinc-950 border-b border-border">
        <div className="container mx-auto px-6">
          <Reveal className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight">Our Services</h2>
            <p className="text-muted-foreground max-w-sm">Automotive upholstery and motor trimming in Wangara, Perth — from car seat repairs and leather retrims to custom interiors and classic car restoration.</p>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {[
              {
                title: "Seat Repairs",
                desc: "Car seat upholstery repairs in Perth, including torn fabric, cracked vinyl, worn leather bolsters, damaged foam and seat cushion restoration.",
              },
              {
                title: "Headlinings",
                desc: "Sagging car roof lining repairs and headliner replacement in Perth, restoring worn, loose or stained automotive headlining fabric.",
              },
              {
                title: "Tonneau Covers",
                desc: "Custom-fitted tray and ute covers built to protect your load while looking good.",
              },
              {
                title: "Steering Wheel Recovers",
                desc: "Leather steering wheel retrimming and recovering, replacing worn, peeling or damaged steering wheel upholstery with precise stitching.",
              },
              {
                title: "Leather Retrims",
                desc: "Custom car leather interiors, full seat retrims, suede and Alcantara-style upholstery, cloth and vinyl seat recovering, diamond stitching and bespoke interior trim.",
              },
              {
                title: "Classic Car Resto Seat Work",
                desc: "Classic car interior restoration, vintage seat upholstery, muscle car retrims and period-inspired automotive trimming for restoration and custom builds.",
              },
              {
                title: "General Repairs and Maintenance",
                desc: "Interior trim repairs for door cards, armrests, centre consoles, damaged vinyl, loose upholstery and other worn car cabin surfaces.",
              },
              {
                title: "Carpet Replacement",
                desc: "Automotive carpet replacement and custom car floor carpeting, including worn, torn or faded interior carpet and boot trim.",
              },
              {
                title: "Marine Seats",
                desc: "Repairing and reupholstering boat seating made to withstand sun, salt, and spray.",
              },
            ].map((service, i) => {
              const isOpen = openService === i;
              return (
                <Reveal key={i} delay={i * 60} className="relative z-0 transition-[opacity,transform,translate] md:focus-within:z-20 md:hover:z-30">
                  <button
                    type="button"
                    onClick={() => setOpenService(isOpen ? null : i)}
                    className="group relative w-full text-left border-t border-border pt-6"
                  >
                    <h3 className={cn(
                      "text-xl font-medium transition-colors md:group-hover:text-primary",
                      isOpen && "text-primary"
                    )}>
                      {service.title}
                    </h3>
                    <p className={cn(
                      "md:hidden overflow-hidden text-sm font-light text-muted-foreground transition-all duration-300 ease-out",
                      isOpen ? "max-h-40 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
                    )}>
                      {service.desc}
                    </p>
                    <div className="pointer-events-none absolute left-0 top-full z-20 mt-2 hidden w-72 max-w-[80vw] translate-y-1 opacity-0 transition-all duration-200 md:block md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-visible:translate-y-0 md:group-focus-visible:opacity-100">
                      <p className="border border-border bg-zinc-900 px-4 py-3 text-sm font-light text-muted-foreground shadow-lg">
                        {service.desc}
                      </p>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          <p className="mt-16 text-center text-lg font-medium uppercase tracking-widest text-primary">
            And Much More
            <p className="text-white text-sm mt-2">
  Enquire for details on other services
</p>
          </p>
        </div>
      </section>

      {/* Projects Showcase */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-6">
          <Reveal>
            <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-16">Recent Projects</h2>
          </Reveal>
          
          <div className="flex flex-col gap-12">
            {projects.map((project, idx) => (
              <Reveal key={idx} className="flex flex-col gap-3">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1 md:gap-4">
                  <h3 className="text-lg md:text-xl font-bold uppercase text-white">{project.title}</h3>
                  <p className="text-primary text-sm font-medium">{project.desc}</p>
                </div>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5 md:gap-3">
                  {project.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setActiveGallery({ projectIndex: idx, imageIndex: i })}
                      className="aspect-square bg-zinc-900 overflow-hidden relative group cursor-zoom-in"
                    >
                      <img 
                        src={img} 
                        alt={`${project.title} detail ${i+1}`} 
                        className="w-full h-full object-cover opacity-100 group-hover:scale-105 transition-transform duration-500 ease-out" 
                      />
                      <div className="absolute inset-0 border border-white/10 pointer-events-none" />
                    </button>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Local automotive upholstery search information */}
      <section className="py-12 bg-background border-b border-border" aria-labelledby="perth-trimming-heading">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 id="perth-trimming-heading" className="text-2xl md:text-3xl font-bold uppercase tracking-tight mb-4">Motor Trimming &amp; Car Upholstery in Perth</h2>
          <p className="text-muted-foreground leading-relaxed">
            Based in Wangara, Western Australia, Ace Automotive Trimming specialises in automotive upholstery, car interior retrimming and custom vehicle interiors for Perth motorists. Our trimming work includes leather car seats, vinyl and cloth upholstery, seat bolster repairs, sagging roof lining replacement, headlining repairs, steering wheel leather recovering, door trim repairs, carpet replacement and classic car interior restoration. Whether you're refreshing a daily driver's worn interior or planning a complete custom retrim, contact us to discuss your vehicle and the finish you're after.
          </p>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-24 bg-zinc-950 border-y border-border">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-8">The Craftsman</h2>
              <div className="space-y-6 text-muted-foreground text-lg font-light">
                <p>
                  Ace Automotive Trimming is operated by Anthony Lenzo, a qualified tradesman with a lifelong background in classic and custom cars.
                </p>
                <p>
                  Established in 2021, the business was built on a foundation of meticulous attention to detail and a genuine passion for automotive culture. We don't just replace material; we restore character and elevate the driving experience.
                </p>
                <p className="text-white font-medium">
                  Licensed Repairer WA — MRB 13098
                </p>
                <img
                  src={licensedRepairerLogo}
                  alt="Licensed Repairer Western Australia"
                  className="w-32 h-auto"
                />
              </div>
            </Reveal>
            <Reveal delay={150} className="aspect-square bg-zinc-900 flex items-center justify-center p-12 border border-border">
              {/* Abstract logo graphic for the about section */}
              <img src={logo} alt="Ace Logo" className="opacity-20 brightness-0 invert max-w-full h-auto" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Contact / Enquiry Form */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16">
            <Reveal>
              <h2 className="text-4xl md:text-6xl font-bold uppercase tracking-tight mb-8">Get In Touch</h2>
              <p className="text-muted-foreground mb-12">
                Ready to discuss your next project or finally get that trim repaired? Fill out the form with details about your vehicle and what you're looking to achieve, and we'll get back to you as soon as possible.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1 uppercase tracking-wider">Workshop</h4>
                    <p className="text-muted-foreground">Unit 3/47 Dellamarta Road<br/>Wangara WA 6065</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1 uppercase tracking-wider">Phone</h4>
                    <p className="text-muted-foreground">0434 313 810</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-6 h-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-white mb-1 uppercase tracking-wider">Email</h4>
                    <p className="text-muted-foreground">admin@aceautotrim.com.au</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                <a href="#" className="w-12 h-12 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="https://www.instagram.com/aceautotrim/" target="_blank" rel="noopener noreferrer" aria-label="Ace Automotive Trimming on Instagram" className="w-12 h-12 flex items-center justify-center border border-border text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={150} className="bg-card p-8 border border-border">
              <h3 className="text-2xl font-bold uppercase mb-6 text-white border-b border-border pb-4">Project Enquiry</h3>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wider text-xs text-muted-foreground">Name *</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" className="bg-background border-border rounded-none h-12 focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wider text-xs text-muted-foreground">Email *</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" type="email" className="bg-background border-border rounded-none h-12 focus-visible:ring-primary" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wider text-xs text-muted-foreground">Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="0400 000 000" className="bg-background border-border rounded-none h-12 focus-visible:ring-primary" {...field} value={field.value || ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="vehicle"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase tracking-wider text-xs text-muted-foreground">Vehicle Make/Model</FormLabel>
                          <FormControl>
                            <Input placeholder="e.g. Holden VY SS" className="bg-background border-border rounded-none h-12 focus-visible:ring-primary" {...field} value={field.value || ''} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase tracking-wider text-xs text-muted-foreground">Project Details *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Tell us about the work you need done..." 
                            className="min-h-[120px] bg-background border-border rounded-none resize-none focus-visible:ring-primary" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="space-y-2">
                    <label htmlFor="enquiry-images" className="block uppercase tracking-wider text-xs text-muted-foreground">
                      Attach Images (Optional)
                    </label>
                    <Input
                      key={imageInputKey}
                      id="enquiry-images"
                      name="attachments"
                      type="file"
                      multiple
                      accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
                      className="bg-background border-border rounded-none h-auto min-h-12 py-3 focus-visible:ring-primary file:mr-4 file:text-foreground"
                      onChange={(event) => {
                        const files = Array.from(event.target.files || []);
                        if (files.length > 5) {
                          event.target.value = "";
                          setEnquiryImages([]);
                          toast({ variant: "destructive", title: "Too many photos", description: "Please select up to 5 photos." });
                          return;
                        }
                        if (files.some((file) => file.size > 10 * 1024 * 1024)) {
                          event.target.value = "";
                          setEnquiryImages([]);
                          toast({ variant: "destructive", title: "Photo too large", description: "Each photo must be 10 MB or smaller." });
                          return;
                        }
                        setEnquiryImages(files);
                      }}
                    />
                    <p className="text-xs text-muted-foreground">
                      Up to 5 photos, maximum 10 MB each. JPG, PNG, WebP or HEIC.
                    </p>
                    {enquiryImages.length > 0 && (
                      <ul className="text-sm text-muted-foreground space-y-1" aria-live="polite">
                        {enquiryImages.map((file, index) => (
                          <li key={index} className="break-all">{file.name}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-14 rounded-none bg-primary text-primary-foreground font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors"
                    disabled={submitting}
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Submit Enquiry"
                    )}
                  </Button>
                </form>
              </Form>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      
{/* Project Gallery Lightbox */}
{activeGallery && (() => {
  const project = projects[activeGallery.projectIndex];
  const imageIndex = activeGallery.imageIndex;
  const total = project.images.length;

  const navigate = (direction: number) => {
    setActiveGallery({
      projectIndex: activeGallery.projectIndex,
      imageIndex: (imageIndex + direction + total) % total,
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 p-4 md:p-12"
      onClick={() => setActiveGallery(null)}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} photo gallery`}
    >
      <button
        type="button"
        onClick={() => setActiveGallery(null)}
        className="absolute top-5 right-5 z-20 p-3 text-white"
        aria-label="Close gallery"
      >
        <X className="w-7 h-7" />
      </button>

      <div
        className="text-center mb-5"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-white font-bold uppercase tracking-widest">
          {project.title}
        </h3>
        <p className="text-zinc-400 text-sm mt-2">
          {imageIndex + 1} / {total}
        </p>
      </div>

      <div
        className="relative flex items-center justify-center w-full max-w-6xl min-h-0"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => {
          e.currentTarget.dataset.touchX =
            String(e.touches[0].clientX);
        }}
        onTouchEnd={(e) => {
          const startX = Number(e.currentTarget.dataset.touchX);
          const difference = e.changedTouches[0].clientX - startX;

          if (Math.abs(difference) > 50) {
            navigate(difference < 0 ? 1 : -1);
          }
        }}
      >
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="absolute left-0 z-10 p-2 md:p-4 bg-black/60 text-white hover:text-primary"
          aria-label="Previous photo"
        >
          <ChevronLeft className="w-7 h-7 md:w-10 md:h-10" />
        </button>

        <img
          src={project.images[imageIndex]}
          alt={`${project.title} photo ${imageIndex + 1}`}
          className="max-w-full max-h-[70vh] object-contain"
        />

        <button
          type="button"
          onClick={() => navigate(1)}
          className="absolute right-0 z-10 p-2 md:p-4 bg-black/60 text-white hover:text-primary"
          aria-label="Next photo"
        >
          <ChevronRight className="w-7 h-7 md:w-10 md:h-10" />
        </button>
      </div>
    </div>
  );
})()}

      {/* Footer */}
      <footer className="border-t border-border bg-zinc-950 py-12 text-center text-muted-foreground text-sm">
        <div className="container mx-auto px-6 flex flex-col items-center gap-4">
          <img src={logo} alt="Ace Automotive Trimming" className="w-24 opacity-50 brightness-0 invert" />
          <p>© {new Date().getFullYear()} Ace Automotive Trimming. All rights reserved.</p>
          <p className="uppercase tracking-widest text-xs">Licensed Repairer WA — MRB 13098</p>
        </div>
      </footer>
    </div>
  );
}
