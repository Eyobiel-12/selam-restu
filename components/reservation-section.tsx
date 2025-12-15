"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Calendar, Clock, Users, Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

const reservationSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .regex(/^[\d\s\+\-\(\)]+$/, "Phone number contains invalid characters"),
  date: z.string().min(1, "Please select a date"),
  time: z.string().min(1, "Please select a time"),
  guests: z.string().min(1, "Please select number of guests"),
  message: z.string().max(500, "Message must be less than 500 characters").optional(),
})

type ReservationFormData = z.infer<typeof reservationSchema>

export function ReservationSection() {
  const [minDate, setMinDate] = useState("")

  useEffect(() => {
    // Set min date on client side only to avoid hydration mismatch
    setMinDate(new Date().toISOString().split("T")[0])
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    mode: "onBlur",
  })

  const onSubmit = async (data: ReservationFormData) => {
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      console.log("Reservation submitted:", data)
      
      toast.success("Reservation Request Submitted!", {
        description: "We'll contact you shortly to confirm your reservation.",
        duration: 5000,
      })

      reset()
    } catch (error) {
      toast.error("Something went wrong", {
        description: "Please try again or call us directly.",
        duration: 5000,
      })
    }
  }

  const timeSlots = [
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
    "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
    "20:00", "20:30", "21:00", "21:30"
  ]

  return (
    <section id="reservation" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-primary text-sm tracking-[0.3em] uppercase font-sans mb-4 block">
              Reservations
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-8">
              Book Your <span className="italic text-primary">Experience</span>
            </h2>
            <p className="text-muted-foreground font-sans font-light leading-relaxed mb-8">
              Join us for an unforgettable dining experience. Whether it&apos;s a romantic dinner, a family gathering,
              or a celebration with friends, we&apos;ll make your visit special.
            </p>

            <div className="space-y-6">
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-full">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Opening Days</h4>
                  <p className="text-muted-foreground font-sans text-sm">Daily</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Opening Hours</h4>
                  <p className="text-muted-foreground font-sans text-sm">14:00 - 03:00</p>
                  <p className="text-primary font-sans text-xs mt-1">Keuken tot 22:00</p>
                </div>
              </motion.div>
              <motion.div
                className="flex items-center gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center rounded-full">
                  <Users className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">Group Reservations</h4>
                  <p className="text-muted-foreground font-sans text-sm">Available for 10+ guests</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit(onSubmit)} className="bg-card p-8 md:p-10 shadow-lg">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Name Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                    Name *
                  </label>
                  <Input
                    {...register("name")}
                    placeholder="Your name"
                    className={cn(
                      "transition-all duration-300",
                      errors.name && "border-destructive focus-visible:ring-destructive"
                    )}
                  />
                  <AnimatePresence>
                    {errors.name && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-destructive text-xs mt-1 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" />
                        {errors.name.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Email Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 }}
                >
                  <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                    Email *
                  </label>
                  <Input
                    type="email"
                    {...register("email")}
                    placeholder="your@email.com"
                    className={cn(
                      "transition-all duration-300",
                      errors.email && "border-destructive focus-visible:ring-destructive"
                    )}
                  />
                  <AnimatePresence>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-destructive text-xs mt-1 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" />
                        {errors.email.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Phone Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                    Phone *
                  </label>
                  <Input
                    type="tel"
                    {...register("phone")}
                    placeholder="+31 6 12345678"
                    className={cn(
                      "transition-all duration-300",
                      errors.phone && "border-destructive focus-visible:ring-destructive"
                    )}
                  />
                  <AnimatePresence>
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-destructive text-xs mt-1 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" />
                        {errors.phone.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Guests Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 }}
                >
                  <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                    Guests *
                  </label>
                  <select
                    {...register("guests")}
                    className={cn(
                      "w-full h-9 rounded-md border bg-background px-3 py-1 text-sm shadow-xs transition-all duration-300",
                      "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring",
                      errors.guests
                        ? "border-destructive focus-visible:ring-destructive/20"
                        : "border-border"
                    )}
                  >
                    <option value="">Select guests</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <option key={num} value={num.toString()}>
                        {num} {num === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                    <option value="10+">10+ Guests</option>
                  </select>
                  <AnimatePresence>
                    {errors.guests && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-destructive text-xs mt-1 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" />
                        {errors.guests.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Date Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                    Date *
                  </label>
                  <Input
                    type="date"
                    {...register("date")}
                    min={minDate}
                    className={cn(
                      "transition-all duration-300",
                      errors.date && "border-destructive focus-visible:ring-destructive"
                    )}
                  />
                  <AnimatePresence>
                    {errors.date && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-destructive text-xs mt-1 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" />
                        {errors.date.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* Time Field */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 }}
                >
                  <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                    Time *
                  </label>
                  <select
                    {...register("time")}
                    className={cn(
                      "w-full h-9 rounded-md border bg-background px-3 py-1 text-sm shadow-xs transition-all duration-300",
                      "focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:border-ring",
                      errors.time
                        ? "border-destructive focus-visible:ring-destructive/20"
                        : "border-border"
                    )}
                  >
                    <option value="">Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                  <AnimatePresence>
                    {errors.time && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="text-destructive text-xs mt-1 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3 h-3" />
                        {errors.time.message}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>

              {/* Message Field */}
              <motion.div
                className="mt-6"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <label className="block text-sm font-sans text-muted-foreground mb-2 uppercase tracking-wider">
                  Special Requests
                </label>
                <Textarea
                  {...register("message")}
                  rows={4}
                  placeholder="Any dietary requirements or special requests..."
                  className={cn(
                    "transition-all duration-300",
                    errors.message && "border-destructive focus-visible:ring-destructive"
                  )}
                />
                <AnimatePresence>
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="text-destructive text-xs mt-1 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3 h-3" />
                      {errors.message.message}
                    </motion.p>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                className={cn(
                  "mt-8 w-full py-4 bg-primary text-primary-foreground text-sm tracking-widest uppercase font-sans",
                  "hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed",
                  "flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
                )}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting...
                  </>
                ) : isSubmitSuccessful ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    Submitted!
                  </>
                ) : (
                  "Request Reservation"
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
