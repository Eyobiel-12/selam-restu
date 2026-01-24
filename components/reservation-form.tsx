"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import emailjs from "@emailjs/browser"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// EmailJS configuration
const EMAILJS_SERVICE_ID = "service_v5vnf2h"
const EMAILJS_TEMPLATE_ID = "template_vxrsmju"
const EMAILJS_PUBLIC_KEY = "nmxU7-De4vgLwlx_b"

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

export function ReservationForm() {
  const [minDate, setMinDate] = useState("")

  useEffect(() => {
    // Set min date on client side only to avoid hydration mismatch
    setMinDate(new Date().toISOString().split("T")[0])
    
    // Initialize EmailJS
    emailjs.init(EMAILJS_PUBLIC_KEY)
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
      // Format date for display
      const formattedDate = new Date(data.date).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      })

      // Prepare email template parameters
      // These variables should match your EmailJS template (template_vxrsmju)
      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        phone: data.phone,
        date: formattedDate,
        time: data.time,
        guests: data.guests,
        message: data.message || "No special requests",
        // Additional fields for better email formatting
        reservation_date: data.date,
        reservation_time: data.time,
        number_of_guests: data.guests,
        special_requests: data.message || "None",
        // Restaurant name for email context
        restaurant_name: "Selam Restaurant",
      }

      // Send email via EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      )

      console.log("Reservation email sent successfully:", data)
      
      toast.success("Reservation Request Submitted!", {
        description: "We've received your reservation and will contact you shortly to confirm.",
        duration: 5000,
      })

      reset()
    } catch (error) {
      console.error("EmailJS error:", error)
      toast.error("Something went wrong", {
        description: "Please try again or call us directly at (06) 85 41 95 34",
        duration: 5000,
      })
    }
  }

  const timeSlots = [
    "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
    "17:00", "17:30", "18:00", "18:30", "19:00", "19:30",
    "20:00", "20:30", "21:00", "21:30", "22:00"
  ]

  return (
    <motion.form
      onSubmit={handleSubmit(onSubmit)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-card border border-border p-8 md:p-10 shadow-lg"
    >
      <h3 className="text-2xl font-serif font-semibold text-foreground mb-6">
        Reservation Details
      </h3>

      <div className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Name Field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <label className="block text-sm font-medium text-foreground mb-2">
              Name <span className="text-destructive">*</span>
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
                  className="text-destructive text-sm mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.name.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Email Field */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
          >
            <label className="block text-sm font-medium text-foreground mb-2">
              Email <span className="text-destructive">*</span>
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
                  className="text-destructive text-sm mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Phone Field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <label className="block text-sm font-medium text-foreground mb-2">
            Phone <span className="text-destructive">*</span>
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
                className="text-destructive text-sm mt-1 flex items-center gap-1"
              >
                <AlertCircle className="w-3 h-3" />
                {errors.phone.message}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Date Field */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
          >
            <label className="block text-sm font-medium text-foreground mb-2">
              Date <span className="text-destructive">*</span>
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
                  className="text-destructive text-sm mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.date.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Time Field */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <label className="block text-sm font-medium text-foreground mb-2">
              Time <span className="text-destructive">*</span>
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
                  className="text-destructive text-sm mt-1 flex items-center gap-1"
                >
                  <AlertCircle className="w-3 h-3" />
                  {errors.time.message}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Guests Field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
        >
          <label className="block text-sm font-medium text-foreground mb-2">
            Number of Guests <span className="text-destructive">*</span>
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
            <option value="">Select number of guests</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <option key={num} value={num.toString()}>
                {num} {num === 1 ? "Guest" : "Guests"}
              </option>
            ))}
            <option value="10+">10+ Guests (Please call)</option>
          </select>
          <AnimatePresence>
            {errors.guests && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="text-destructive text-sm mt-1 flex items-center gap-1"
              >
                <AlertCircle className="w-3 h-3" />
                {errors.guests.message}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Message Field */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label className="block text-sm font-medium text-foreground mb-2">
            Special Requests
          </label>
          <Textarea
            {...register("message")}
            rows={4}
            placeholder="Any dietary requirements, allergies, or special requests..."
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
                className="text-destructive text-sm mt-1 flex items-center gap-1"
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
            "w-full py-4 bg-primary text-primary-foreground text-sm font-medium tracking-wider uppercase",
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

        <p className="text-xs text-muted-foreground text-center">
          * Required fields. We'll confirm your reservation within 24 hours.
        </p>
      </div>
    </motion.form>
  )
}
