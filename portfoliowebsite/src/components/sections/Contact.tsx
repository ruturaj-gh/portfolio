"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import { ContactFormData } from "@/types";

const contactFormSchema = z.object({
	firstName: z.string().min(1, "First name is required"),
	lastName: z.string().min(1, "Last name is required"),
	email: z.string().email("Invalid email address"),
	message: z
		.string()
		.min(10, "Message must be at least 10 characters")
		.max(500, "Message cannot exceed 500 characters"),
	company: z.string().optional(),
	honeypotField: z.string().optional(),
});

export default function Contact() {
	const [loading, setLoading] = useState(false);
	const [submissionStatus, setSubmissionStatus] = useState<
		"success" | "error" | null
	>(null);

	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm<ContactFormData>({
		resolver: zodResolver(contactFormSchema),
	});

	const onSubmit = async (data: ContactFormData) => {
		setLoading(true);
		setSubmissionStatus(null);
		try {
			const formData = new FormData();
			formData.append("firstName", data.firstName);
			formData.append("lastName", data.lastName);
			formData.append("email", data.email);
			formData.append("company", data.company || "");
			formData.append("message", data.message);
			const accessKey = process.env.NEXT_PUBLIC_WEBACCESSKEY ?? "";
			formData.append("access_key", accessKey);
			const response = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				body: formData,
			});

			const result = await response.json();
			if (result.success) {
				setSubmissionStatus("success");
				reset();
				setTimeout(() => setSubmissionStatus(null), 5000);
			} else {
				console.error("Submission failed:", result);
				setSubmissionStatus("error");
				setTimeout(() => setSubmissionStatus(null), 5000);
			}
		} catch (error) {
			console.error("Network error:", error);
			setSubmissionStatus("error");
			setTimeout(() => setSubmissionStatus(null), 5000);
		} finally {
			setLoading(false);
		}
	};

	return (
		<section id="contact" className="contact-section section-pad">
			<div className="page-width contact-grid">
				<motion.div
					initial={{ opacity: 0, y: 16 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.3 }}
					transition={{ duration: 0.55 }}
				>
					<span className="eyebrow">05 / Let&apos;s connect</span>
					<h2 className="contact-title">
						Get in
						<span className="serif-accent">touch.</span>
					</h2>
					<p className="contact-copy">
						Have a challenging problem or something worth building? I&apos;d love to hear about it.
					</p>
					<div className="contact-direct-links">
						<a href="mailto:rutughumkar33@gmail.com">rutughumkar33@gmail.com</a>
						<a href="tel:+919834268023">+91 98342 68023</a>
					</div>
					<div className="contact-socials">
						<Link href="https://github.com/ruturaj-gh" target="_blank" rel="noopener noreferrer">
							GitHub ↗
						</Link>
						<Link href="https://linkedin.com/in/ruturajghumkar" target="_blank" rel="noopener noreferrer">
							LinkedIn ↗
						</Link>
					</div>
				</motion.div>

				<motion.form
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.55 }}
					onSubmit={handleSubmit(onSubmit)}
					className="contact-form"
				>
					<div className="contact-fields">
						<Input
							id="firstName"
							label="First name"
							placeholder="Your first name"
							autoComplete="given-name"
							{...register("firstName")}
							error={errors.firstName?.message}
						/>
						<Input
							id="lastName"
							label="Last name"
							placeholder="Your last name"
							autoComplete="family-name"
							{...register("lastName")}
							error={errors.lastName?.message}
						/>
						<Input
							id="email"
							label="Email"
							type="email"
							placeholder="you@example.com"
							autoComplete="email"
							{...register("email")}
							error={errors.email?.message}
						/>
						<Input
							id="company"
							label="Company (optional)"
							placeholder="Company or organisation"
							autoComplete="organization"
							{...register("company")}
							error={errors.company?.message}
						/>
					</div>

					<Textarea
						id="message"
						label="Message"
						placeholder="Tell me a little about what you have in mind..."
						{...register("message")}
						error={errors.message?.message}
					/>

					<input
						type="text"
						id="honeypotField"
						{...register("honeypotField")}
						className="sr-only"
						aria-hidden="true"
						tabIndex={-1}
						autoComplete="off"
					/>

					<button type="submit" className="button-lime" disabled={loading}>
						{loading ? "Sending..." : "Send message"}
						<FiArrowRight aria-hidden="true" />
					</button>

					{submissionStatus === "success" && (
						<motion.p
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							className="form-status form-status-success"
							role="status"
						>
							Message sent successfully! I&apos;ll get back to you soon.
						</motion.p>
					)}
					{submissionStatus === "error" && (
						<motion.p
							initial={{ opacity: 0, y: 10 }}
							animate={{ opacity: 1, y: 0 }}
							className="form-status form-status-error"
							role="alert"
						>
							Failed to send message. Please try again later.
						</motion.p>
					)}
				</motion.form>
			</div>
		</section>
	);
}
