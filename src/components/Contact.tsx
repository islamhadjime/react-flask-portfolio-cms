
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { useLanguage, useSiteSettingsData } from "@/contexts/LanguageContext";
import { submitContact } from "@/lib/api";

const getSchema = (t: { nameError?: string; emailError?: string; messageError?: string }) => z.object({
  name: z.string().trim().min(1, t.nameError || "Введите имя").max(100),
  email: z.string().trim().email(t.emailError || "Некорректный email").max(255),
  message: z.string().trim().min(1, t.messageError || "Введите сообщение").max(1000),
});

type FormData = z.infer<ReturnType<typeof getSchema>>;

const Contact = () => {
  const { t } = useLanguage();
  const settings = useSiteSettingsData();
  const [sending, setSending] = useState(false);

  const telegramUrl = settings?.telegramUrl || "https://t.me/digitalstudio";
  const telegramHandle = settings?.telegramHandle || "@digitalstudio";

  const schema = getSchema({
    nameError: t.contact.nameError,
    emailError: t.contact.emailError,
    messageError: t.contact.messageError,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setSending(true);
    try {
      const res = await submitContact(data);
      if (!res.ok) throw new Error("Failed");
      toast.success(t.contact.successMessage);
      reset();
    } catch {
      toast.error("Не удалось отправить сообщение");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm uppercase tracking-[0.2em] text-primary mb-3">{t.contact.pretitle}</p>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-foreground">{t.contact.title}</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.form
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <input
                {...register("name")}
                placeholder={t.contact.namePlaceholder}
                className="w-full px-5 py-4 rounded-xl bg-card/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
              />
              {errors.name && <p className="text-destructive text-sm mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <input
                {...register("email")}
                placeholder={t.contact.emailPlaceholder}
                className="w-full px-5 py-4 rounded-xl bg-card/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
              />
              {errors.email && <p className="text-destructive text-sm mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <textarea
                {...register("message")}
                rows={5}
                placeholder={t.contact.messagePlaceholder}
                className="w-full px-5 py-4 rounded-xl bg-card/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
              />
              {errors.message && <p className="text-destructive text-sm mt-1">{errors.message.message}</p>}
            </div>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-medium hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #9333ea, #db2777)' }}
            >
              {sending ? t.contact.sending : t.contact.sendButton}
              <Send size={18} />
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center gap-8"
          >
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group active:scale-95 transition-transform duration-150"
            >
              <div className="flex items-start gap-4 p-4 rounded-xl bg-secondary/5 hover:bg-secondary/10 active:bg-secondary/15 border border-primary/10 hover:border-primary/30 transition-all duration-300">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-primary" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </div>
                <div>
                  <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                    {t.contact.telegram}
                  </h3>
                  <p className="text-muted-foreground">{telegramHandle}</p>
                </div>
              </div>
            </a>

            <div className="p-6 rounded-xl bg-card/30 border border-primary/10">
              <p className="text-sm text-muted-foreground leading-relaxed">{t.contact.note}</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
