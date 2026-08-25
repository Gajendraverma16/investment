"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";

const F = { inter: "var(--font-inter)" };

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!formData.name.trim()) e.name = "Name is required";
    if (!formData.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = "Please enter a valid email";
    if (!formData.subject) e.subject = "Please select a subject";
    if (!formData.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSent(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const inputBase: React.CSSProperties = {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "12px",
    background: "#FFFFFF",
    color: "#1A1A1A",
    fontSize: "16px", // 16px prevents iOS zoom
    fontFamily: F.inter,
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
  };

  const getInputStyle = (field: string): React.CSSProperties => ({
    ...inputBase,
    border: errors[field] ? "1.5px solid #B91C1C" : "1px solid #D4CFC4",
  });

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.18em",
    color: "#7A7A7A",
    marginBottom: "8px",
    fontFamily: F.inter,
    textTransform: "uppercase",
  };

  return (
    <main style={{ backgroundColor: "#F8F4ED", color: "#1A1A1A" }}>
      {/* Hero */}
      <section
        style={{ background: "#0A0807", position: "relative", overflow: "hidden" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 80% 40%, rgba(139,115,85,0.11) 0%, transparent 65%)",
          }}
        />
        <div
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-16 relative z-10"
          style={{
            paddingTop: "clamp(100px,16vh,160px)",
            paddingBottom: "clamp(48px,6vw,80px)",
          }}
        >
          <p
            style={{
              color: "#8B7355",
              fontSize: "10px",
              letterSpacing: "0.32em",
              fontWeight: 700,
              marginBottom: "16px",
              fontFamily: F.inter,
            }}
            className="uppercase"
          >
            Contact
          </p>
          <h1
            className="font-serif"
            style={{
              fontSize: "clamp(32px,6vw,72px)",
              color: "#F8F4ED",
              letterSpacing: "-0.04em",
              lineHeight: "1.0",
              fontWeight: 700,
              marginBottom: "16px",
            }}
          >
            Get in Touch.
          </h1>
          <p
            style={{
              color: "rgba(248,244,237,0.55)",
              fontSize: "clamp(15px,1.4vw,17px)",
              maxWidth: "480px",
              lineHeight: "1.75",
              fontFamily: F.inter,
            }}
          >
            Have questions about our investment opportunities? Reach out to
            Dhammendra Holkar at DNA Investment.
          </p>
        </div>
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(to right, transparent, rgba(139,115,85,0.30) 30%, rgba(139,115,85,0.30) 70%, transparent)",
          }}
        />
      </section>

      {/* Form + Info */}
      <section style={{ background: "#F8F4ED" }}>
        <div
          className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-16"
          style={{
            paddingTop: "clamp(48px,6vw,80px)",
            paddingBottom: "clamp(48px,6vw,80px)",
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Form — 3 cols */}
            <div
              className="lg:col-span-3"
              style={{
                background: "#FFFFFF",
                border: "1px solid #E8E0D4",
                borderRadius: "20px",
                padding: "clamp(24px,4vw,40px)",
              }}
            >
              <h2
                className="font-serif"
                style={{
                  color: "#1A1A1A",
                  fontSize: "clamp(20px,2.5vw,24px)",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  marginBottom: "24px",
                }}
              >
                Send us a Message
              </h2>

              {sent ? (
                <div style={{ textAlign: "center", padding: "40px 0" }}>
                  <div
                    style={{
                      width: "56px",
                      height: "56px",
                      background: "rgba(90,138,90,0.12)",
                      border: "1px solid rgba(90,138,90,0.25)",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 16px",
                    }}
                    aria-hidden="true"
                  >
                    <CheckCircle
                      style={{ width: "22px", height: "22px", color: "#5A8A5A" }}
                    />
                  </div>
                  <h3
                    style={{
                      color: "#1A1A1A",
                      fontSize: "18px",
                      fontWeight: 700,
                      fontFamily: F.inter,
                      marginBottom: "8px",
                    }}
                  >
                    Message Sent
                  </h3>
                  <p
                    style={{
                      color: "#6B6B6B",
                      fontSize: "14px",
                      fontFamily: F.inter,
                    }}
                  >
                    Thank you! We&apos;ll be in touch soon.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{ display: "flex", flexDirection: "column", gap: "20px" }}
                >
                  {/* Name */}
                  <div>
                    <label htmlFor="name" style={labelStyle}>
                      Full Name *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      style={getInputStyle("name")}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p
                        id="name-error"
                        role="alert"
                        style={{
                          color: "#B91C1C",
                          fontSize: "12px",
                          marginTop: "6px",
                          fontFamily: F.inter,
                        }}
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" style={labelStyle}>
                      Email Address *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      style={getInputStyle("email")}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      aria-invalid={!!errors.email}
                    />
                    {errors.email && (
                      <p
                        id="email-error"
                        role="alert"
                        style={{
                          color: "#B91C1C",
                          fontSize: "12px",
                          marginTop: "6px",
                          fontFamily: F.inter,
                        }}
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" style={labelStyle}>
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      style={getInputStyle("phone")}
                    />
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" style={labelStyle}>
                      Subject *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      style={getInputStyle("subject")}
                      aria-describedby={
                        errors.subject ? "subject-error" : undefined
                      }
                      aria-invalid={!!errors.subject}
                    >
                      <option value="">Select a subject</option>
                      <option value="investment">Investment Inquiry</option>
                      <option value="support">General Support</option>
                      <option value="partnership">Partnership</option>
                      <option value="other">Other</option>
                    </select>
                    {errors.subject && (
                      <p
                        id="subject-error"
                        role="alert"
                        style={{
                          color: "#B91C1C",
                          fontSize: "12px",
                          marginTop: "6px",
                          fontFamily: F.inter,
                        }}
                      >
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" style={labelStyle}>
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="How can we help you?"
                      style={{
                        ...getInputStyle("message"),
                        resize: "none",
                        lineHeight: "1.6",
                      }}
                      aria-describedby={
                        errors.message ? "message-error" : undefined
                      }
                      aria-invalid={!!errors.message}
                    />
                    {errors.message && (
                      <p
                        id="message-error"
                        role="alert"
                        style={{
                          color: "#B91C1C",
                          fontSize: "12px",
                          marginTop: "6px",
                          fontFamily: F.inter,
                        }}
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-3 font-semibold rounded-full transition-all duration-300 hover:scale-[1.02] hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
                    style={{
                      background: "linear-gradient(135deg, #8B7355, #A68B68)",
                      color: "#FFFFFF",
                      fontSize: "15px",
                      padding: "14px 32px",
                      fontFamily: F.inter,
                      boxShadow: "0 6px 28px rgba(139,115,85,0.25)",
                      border: "none",
                      cursor: "pointer",
                      minHeight: "52px",
                    }}
                  >
                    {isLoading ? (
                      "Sending…"
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" aria-hidden="true" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Contact info — 2 cols */}
            <div
              className="lg:col-span-2"
              style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            >
              {[
                {
                  Icon: Mail,
                  title: "Email",
                  items: ["dnafinserv252@gmail.com"],
                },
                {
                  Icon: Phone,
                  title: "Phone",
                  items: ["+91 98260 78890", "+91 97136 66304"],
                },
                {
                  Icon: MapPin,
                  title: "Address",
                  items: [
                    "M-3 Shagun Tower, Vijay Nagar",
                    "Indore, Madhya Pradesh",
                  ],
                },
              ].map(({ Icon, title, items }) => (
                <div
                  key={title}
                  className="flex gap-4"
                  style={{
                    background: "#FFFFFF",
                    border: "1px solid #E8E0D4",
                    borderRadius: "16px",
                    padding: "18px 20px",
                  }}
                >
                  <div
                    style={{
                      width: "44px",
                      height: "44px",
                      background: "rgba(139,115,85,0.08)",
                      border: "1px solid rgba(139,115,85,0.18)",
                      borderRadius: "10px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                    aria-hidden="true"
                  >
                    <Icon
                      style={{
                        width: "18px",
                        height: "18px",
                        color: "#8B7355",
                      }}
                    />
                  </div>
                  <div>
                    <p
                      style={{
                        color: "#1A1A1A",
                        fontSize: "14px",
                        fontWeight: 700,
                        fontFamily: F.inter,
                        marginBottom: "5px",
                      }}
                    >
                      {title}
                    </p>
                    {items.map((s) => (
                      <p
                        key={s}
                        style={{
                          color: "#6B6B6B",
                          fontSize: "13px",
                          fontFamily: F.inter,
                          lineHeight: "1.6",
                        }}
                      >
                        {s}
                      </p>
                    ))}
                  </div>
                </div>
              ))}

              {/* Office hours */}
              <div
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #E8E0D4",
                  borderRadius: "16px",
                  padding: "18px 20px",
                }}
              >
                <p
                  style={{
                    color: "#1A1A1A",
                    fontSize: "14px",
                    fontWeight: 700,
                    fontFamily: F.inter,
                    marginBottom: "14px",
                  }}
                >
                  Office Hours
                </p>
                {[
                  ["Monday – Friday", "9:00 AM – 6:00 PM"],
                  ["Saturday", "10:00 AM – 4:00 PM"],
                  ["Sunday", "Closed"],
                ].map(([d, h]) => (
                  <div
                    key={d}
                    className="flex justify-between"
                    style={{ padding: "9px 0", borderBottom: "1px solid #F0EBE2" }}
                  >
                    <span
                      style={{
                        color: "#6B6B6B",
                        fontSize: "13px",
                        fontFamily: F.inter,
                      }}
                    >
                      {d}
                    </span>
                    <span
                      style={{
                        color: "#4A4A4A",
                        fontSize: "13px",
                        fontFamily: F.inter,
                        fontWeight: 500,
                      }}
                    >
                      {h}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
