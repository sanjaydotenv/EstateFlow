import React from "react";
import { Link } from "react-router";

const Contact = () => {
  const contactDetails = [
    {
      title: "Visit Our Office",
      value: "Arera Colony, Bhopal",
      description: "Madhya Pradesh, India",
    },
    {
      title: "Call Our Team",
      value: "+91 98765 43210",
      description: "Mon - Sat, 9:00 AM - 6:00 PM",
    },
    {
      title: "Email Us",
      value: "hello@estateflow.com",
      description: "We usually reply within 24 hours",
    },
  ];

  const services = [
    "Buying a Property",
    "Selling a Property",
    "Property Investment",
    "Schedule a Property Visit",
    "General Inquiry",
  ];

  return (
    <main className="min-h-screen bg-[#F7F5F0] text-[#171717]">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#E7E5E0]">
        <div className="absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#244D3A]/5 to-transparent" />

        <div className="relative mx-auto max-w-[1320px] px-4 py-16 md:px-6 md:py-24 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#244D3A]">
              Get in Touch
            </p>

            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight md:text-6xl lg:text-7xl">
              Let's Find Your
              <span className="block text-[#244D3A]">Perfect Place.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-[#737373] md:text-lg">
              Whether you're looking for your dream home, exploring investment
              opportunities, or simply have a question, our team is here to help
              you every step of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Content */}
      <section className="mx-auto max-w-[1320px] px-4 py-12 md:px-6 md:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-16">
          {/* Left Information */}
          <div className="lg:col-span-2">
            <div className="mb-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                Contact Information
              </p>

              <h2 className="font-display text-3xl font-semibold">
                We're Always
                <br />
                Happy to Help.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#737373]">
                Reach out to us through any of the following channels. Our
                property specialists are ready to assist you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-7">
              {contactDetails.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E0] bg-white text-[#244D3A]">
                    <span className="material-symbols-outlined text-2xl">
                      {item.icon}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold">{item.title}</h3>

                    <p className="mt-1 text-sm font-medium text-[#244D3A]">
                      {item.value}
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#737373]">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="mt-12 border-t border-[#E7E5E0] pt-8">
              <p className="mb-4 text-sm font-semibold">Follow EstateFlow</p>

              <div className="flex gap-3">
                {[
                  {
                    name: "Instagram",
                  },
                  {
                    name: "Facebook",
                  },
                  {
                    name: "LinkedIn",
                  },
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    aria-label={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E7E5E0] bg-white text-[#171717] transition hover:border-[#244D3A] hover:bg-[#244D3A] hover:text-white"
                  >
                    <span className="material-symbols-outlined text-xl">
                      {social.icon}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Office Hours */}
            <div className="mt-8 rounded-xl border border-[#E7E5E0] bg-white p-5">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-2xl text-[#244D3A]">
                  schedule
                </span>

                <h3 className="text-sm font-semibold">Office Hours</h3>
              </div>

              <div className="mt-4 space-y-2 text-sm text-[#737373]">
                <div className="flex justify-between gap-4">
                  <span>Monday - Friday</span>
                  <span className="font-medium text-[#171717]">
                    9 AM - 6 PM
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span>Saturday</span>
                  <span className="font-medium text-[#171717]">
                    10 AM - 4 PM
                  </span>
                </div>

                <div className="flex justify-between gap-4">
                  <span>Sunday</span>
                  <span className="font-medium text-[#171717]">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-[#E7E5E0] bg-white p-5 md:p-8 lg:p-10">
              <div className="mb-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                  Send an Inquiry
                </p>

                <h2 className="font-display text-2xl font-semibold md:text-3xl">
                  Tell Us What You're Looking For.
                </h2>

                <p className="mt-3 text-sm leading-6 text-[#737373]">
                  Fill out the form below and our team will get back to you
                  shortly.
                </p>
              </div>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
                {/* Name and Email */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium"
                    >
                      Full Name
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A3A3A3] focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium"
                    >
                      Email Address
                      <span className="ml-1 text-red-500">*</span>
                    </label>

                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A3A3A3] focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]"
                    />
                  </div>
                </div>

                {/* Phone and Inquiry */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-2 block text-sm font-medium"
                    >
                      Phone Number
                    </label>

                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+91 00000 00000"
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A3A3A3] focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-inquiry"
                      className="mb-2 block text-sm font-medium"
                    >
                      Inquiry Type
                    </label>

                    <select
                      id="contact-inquiry"
                      defaultValue=""
                      className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3.5 text-sm text-[#737373] outline-none transition focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]"
                    >
                      <option value="" disabled>
                        Select inquiry
                      </option>

                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Property Interest */}
                <div>
                  <label
                    htmlFor="contact-property"
                    className="mb-2 block text-sm font-medium"
                  >
                    Property of Interest
                  </label>

                  <input
                    id="contact-property"
                    type="text"
                    placeholder="Property name or location (optional)"
                    className="w-full rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A3A3A3] focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-sm font-medium"
                  >
                    Your Message
                    <span className="ml-1 text-red-500">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    rows="5"
                    required
                    placeholder="Tell us a little more about what you're looking for..."
                    className="w-full resize-none rounded-lg border border-[#E7E5E0] bg-[#F7F5F0] px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A3A3A3] focus:border-[#244D3A] focus:ring-1 focus:ring-[#244D3A]"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#244D3A] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#193829] sm:w-fit"
                >
                  Send Inquiry
                  <span className="material-symbols-outlined text-lg">
                    arrow_forward
                  </span>
                </button>

                <p className="text-xs leading-5 text-[#737373]">
                  By submitting this form, you agree to be contacted by our
                  property specialists regarding your inquiry.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map / Office Section */}
      <section className="border-t border-[#E7E5E0] bg-white">
        <div className="mx-auto max-w-[1320px] px-4 py-12 md:px-6 md:py-16 lg:px-12">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#244D3A]">
                Our Location
              </p>

              <h2 className="font-display text-3xl font-semibold md:text-4xl">
                Visit Our Office.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-[#737373]">
              We'd love to meet you in person. Visit our office to discuss your
              property requirements.
            </p>
          </div>

          {/* Static Map Visual */}
          <div className="relative flex h-[300px] items-center justify-center overflow-hidden rounded-2xl border border-[#E7E5E0] bg-[#E9E6DE] md:h-[420px]">
            {/* Roads */}
            <div className="absolute inset-0 opacity-40">
              <div className="absolute left-0 top-[25%] h-5 w-full rotate-6 bg-white" />
              <div className="absolute left-0 top-[65%] h-6 w-full -rotate-6 bg-white" />

              <div className="absolute left-[20%] top-0 h-full w-5 rotate-12 bg-white" />
              <div className="absolute left-[70%] top-0 h-full w-6 -rotate-12 bg-white" />

              <div className="absolute left-0 top-[45%] h-3 w-full rotate-12 bg-white" />
            </div>

            {/* Location Card */}
            <div className="relative z-10 rounded-xl border border-[#E7E5E0] bg-white p-6 text-center shadow-xl">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#244D3A]/10 text-[#244D3A]">
             
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold">
                EstateFlow
              </h3>

              <p className="mt-2 text-sm text-[#737373]">
                Arera Colony, Bhopal
              </p>

              <p className="mt-1 text-xs text-[#737373]">
                Madhya Pradesh, India
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#244D3A]">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-6 px-4 py-12 md:px-6 md:py-16 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
              Your Next Chapter
            </p>

            <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
              Ready to Find Your Place?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">
              Explore our curated collection of exceptional properties and
              discover a place you'll love.
            </p>
          </div>

          <Link
            to="/properties"
            className="inline-flex w-fit items-center gap-3 rounded-lg bg-white px-6 py-4 text-sm font-semibold text-[#244D3A] transition hover:bg-[#F7F5F0]"
          >
            Explore Properties
            <span className="material-symbols-outlined text-lg">
              arrow_forward
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Contact;
