"use client";

import type React from "react";
import Link from "next/link";
import {
	CheckCircle2,
	MapPin,
	PlaneTakeoff,
	Sparkles,
	AlertCircle,
} from "lucide-react";
import { useDevisForm } from "@/hooks/use-devis-form";
import { getDictionary, type Locale } from "@/lib/i18n";

const FEATURE_ICONS = [PlaneTakeoff, MapPin, CheckCircle2, CheckCircle2];

export function QuoteSection({ locale = "fr" }: { locale?: Locale }) {
	const t = getDictionary(locale).quote;
	const { loading, error, submitted, handleSubmit, reset } =
		useDevisForm(locale);

	function onSubmit(e: React.FormEvent<HTMLFormElement>) {
		e.preventDefault();
		handleSubmit(e.currentTarget);
	}

	return (
		<section id="devis" className="relative scroll-mt-20 py-20 lg:py-28">
			<div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
				{/* Left copy */}
				<div className="reveal">
					<span className="inline-flex items-center gap-2 text-sm font-semibold tracking-wide text-primary uppercase">
						<Sparkles className="size-4" />
						{t.eyebrow}
					</span>
					<h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl">
						{t.title}
					</h2>
					<p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground text-pretty">
						{t.text}
					</p>

					<ul className="mt-8 grid gap-4 sm:grid-cols-2">
						{t.features.map((text, i) => {
							const Icon = FEATURE_ICONS[i];
							return (
								<li key={text} className="flex items-center gap-3">
									<span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
										<Icon className="size-5" />
									</span>
									<span className="text-sm text-foreground/90">{text}</span>
								</li>
							);
						})}
					</ul>
				</div>

				{/* Form card */}
				<div className="relative">
					<div className="absolute -inset-3 -z-10 rounded-3xl bg-primary/10 blur-2xl" />
					<div data-quote-card className="rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8">
						<h3 className="font-display text-xl font-bold">
							{t.formTitleStart}{" "}
							<span className="text-primary">{t.formTitleHighlight}</span>
						</h3>

						{submitted ? (
							<div className="relative mt-8 flex flex-col items-center gap-4 overflow-hidden rounded-xl border border-primary/25 bg-primary/8 px-6 pt-14 pb-10 text-center">
								{/* Une voiture file sur la route en laissant une traînée cyan */}
								<div className="absolute inset-x-0 top-7" aria-hidden="true">
									<div className="film-motion h-px origin-left animate-[success-road_1s_cubic-bezier(0.6,0,0.2,1)_both] bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
									<span className="film-motion absolute -top-[3px] left-[105%] h-[7px] w-10 animate-[success-car_1s_cubic-bezier(0.6,0,0.2,1)_both] rounded-full bg-gradient-to-r from-transparent to-white opacity-0 shadow-[0_0_16px_4px_rgba(25,203,208,0.8)]" />
								</div>

								{/* Coche qui se dessine, avec une onde */}
								<div className="relative flex size-16 items-center justify-center">
									<span
										className="film-motion absolute inset-0 animate-[success-ring_0.9s_1.15s_ease-out_both] rounded-full border-2 border-primary opacity-0"
										aria-hidden="true"
									/>
									<svg
										viewBox="0 0 52 52"
										className="film-motion size-16 animate-[success-pop_0.5s_0.8s_cubic-bezier(0.16,1,0.3,1)_both] text-primary drop-shadow-[0_0_12px_rgba(25,203,208,0.6)]"
										aria-hidden="true"
									>
										<circle
											cx="26"
											cy="26"
											r="24"
											fill="none"
											stroke="currentColor"
											strokeWidth="2.5"
											strokeDasharray="151"
											className="film-motion animate-[success-draw_0.6s_0.8s_ease-out_both] [--len:151]"
										/>
										<path
											d="M15 27l7 7 15-15"
											fill="none"
											stroke="currentColor"
											strokeWidth="3.5"
											strokeLinecap="round"
											strokeLinejoin="round"
											strokeDasharray="34"
											className="film-motion animate-[success-draw_0.4s_1.2s_cubic-bezier(0.6,0,0.2,1)_both] [--len:34]"
										/>
									</svg>
								</div>
								<p className="film-motion animate-[success-up_0.5s_1.35s_both] font-display text-lg font-semibold">
									{t.successTitle}
								</p>
								<p className="film-motion max-w-xs animate-[success-up_0.5s_1.45s_both] text-sm text-muted-foreground">
									{t.successText}
								</p>
								<button
									type="button"
									onClick={reset}
									className="film-motion mt-2 animate-[success-up_0.5s_1.55s_both] text-sm font-semibold text-primary hover:underline"
								>
									{t.newRequest}
								</button>
							</div>
						) : (
							<form onSubmit={onSubmit} className="mt-6 space-y-4">
								{error && (
									<div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-destructive">
										<AlertCircle className="mt-0.5 size-4 shrink-0" />
										<span>{error}</span>
									</div>
								)}

								<div className="grid gap-4 sm:grid-cols-2">
									<Field
										label={t.fields.name.label}
										name="nom"
										placeholder={t.fields.name.placeholder}
										required
									/>
									<Field
										label={t.fields.email.label}
										name="email"
										type="email"
										placeholder={t.fields.email.placeholder}
										required
									/>
								</div>
								<Field
									label={t.fields.phone.label}
									name="tel"
									type="tel"
									placeholder={t.fields.phone.placeholder}
									required
								/>
								<div className="grid gap-4 sm:grid-cols-2">
									<Field
										label={t.fields.from.label}
										name="depart"
										placeholder={t.fields.from.placeholder}
										required
									/>
									<Field
										label={t.fields.to.label}
										name="arrivee"
										placeholder={t.fields.to.placeholder}
										required
									/>
								</div>
								<Field
									label={t.fields.date.label}
									name="date"
									type="datetime-local"
									required
								/>
								<div>
									<label
										htmlFor="message"
										className="mb-1.5 block text-sm font-medium text-foreground/90"
									>
										{t.fields.message.label}{" "}
										<span className="text-muted-foreground">
											{t.fields.message.optional}
										</span>
									</label>
									<textarea
										id="message"
										name="message"
										rows={3}
										placeholder={t.fields.message.placeholder}
										className="w-full resize-none rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/30"
									/>
								</div>
								<button
									type="submit"
									disabled={loading}
									className="w-full rounded-full bg-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
								>
									{loading ? t.sending : t.submit}
								</button>
								<p className="text-center text-xs leading-relaxed text-muted-foreground">
									{t.privacyNote}{" "}
									<Link
										href="/politique-de-confidentialite"
										className="underline transition-colors hover:text-primary"
									>
										{t.privacyLink}
									</Link>
								</p>
							</form>
						)}
					</div>
				</div>
			</div>
		</section>
	);
}

function Field({
	label,
	name,
	type = "text",
	placeholder,
	required,
}: {
	label: string;
	name: string;
	type?: string;
	placeholder?: string;
	required?: boolean;
}) {
	return (
		<div>
			<label
				htmlFor={name}
				className="mb-1.5 block text-sm font-medium text-foreground/90"
			>
				{label}
			</label>
			<input
				id={name}
				name={name}
				type={type}
				placeholder={placeholder}
				required={required}
				className="w-full rounded-lg border border-input bg-background/50 px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:ring-2 focus:ring-primary/30 [color-scheme:dark]"
			/>
		</div>
	);
}
