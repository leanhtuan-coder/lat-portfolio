import { useRef, useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Banner, Button, ClipboardText, Input, InputArea, LayerCard, LinkButton, Text } from "@cloudflare/kumo";
import { CheckCircleIcon, PaperPlaneTiltIcon, PhoneIcon, WarningCircleIcon } from "@phosphor-icons/react";
import { emailjs as emailConfig, profile } from "../data";
import { Section } from "../components/chrome";

type Status = "idle" | "sending" | "sent" | "failed";
type Errors = Partial<Record<"fullname" | "email" | "message", string>>;

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("fullname") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name) errors.fullname = "Enter your name.";
  if (!email) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (!message) errors.message = "Write a short message.";
  return errors;
}

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await emailjs.sendForm(emailConfig.serviceId, emailConfig.templateId, form, {
        publicKey: emailConfig.publicKey,
      });
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error("Failed to send message:", err);
      setStatus("failed");
    }
  }

  const clear = (field: keyof Errors) => () => {
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (status === "sent" || status === "failed") setStatus("idle");
  };

  return (
    <Section
      id="contact"
      title="Contact"
      description="Reach out about a collaboration, a project, or just to connect."
    >
      <div className="grid gap-6 md:grid-cols-[1fr_1.4fr]">
        <div className="grid content-start gap-5">
          <div className="grid gap-1.5">
            <Text bold>Email</Text>
            <ClipboardText text={profile.email} size="base" />
          </div>
          <div className="grid gap-1.5">
            <Text bold>Phone</Text>
            <div>
              <LinkButton href={profile.phone.href} variant="secondary" icon={<PhoneIcon />}>
                {profile.phone.label}
              </LinkButton>
            </div>
          </div>
          <div className="grid gap-1.5">
            <Text bold>Based in</Text>
            <Text variant="secondary">{profile.location} · GMT+7</Text>
          </div>
        </div>

        <LayerCard className="px-5 py-5">
          <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-4" aria-describedby="form-status">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                label="Name"
                name="fullname"
                autoComplete="name"
                placeholder="Your name"
                error={errors.fullname}
                onChange={clear("fullname")}
              />
              <Input
                label="Email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                error={errors.email}
                onChange={clear("email")}
              />
            </div>
            <InputArea
              label="Message"
              name="message"
              placeholder="What would you like to talk about?"
              rows={5}
              error={errors.message}
              onChange={clear("message")}
            />

            <div id="form-status" aria-live="polite">
              {status === "sent" && (
                <Banner
                  icon={<CheckCircleIcon weight="fill" />}
                  title="Message sent"
                  description="Thanks for reaching out. I'll get back to you shortly."
                />
              )}
              {status === "failed" && (
                <Banner
                  variant="error"
                  icon={<WarningCircleIcon weight="fill" />}
                  title="Couldn't send your message"
                  description={`Please try again, or email ${profile.email} directly.`}
                />
              )}
            </div>

            <div className="flex justify-end">
              <Button type="submit" variant="primary" icon={<PaperPlaneTiltIcon />} loading={status === "sending"}>
                Send message
              </Button>
            </div>
          </form>
        </LayerCard>
      </div>
    </Section>
  );
}
