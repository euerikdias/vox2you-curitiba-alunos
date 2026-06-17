'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { FlowButton } from '@/components/ui/flow-button';
import { Loader2 } from 'lucide-react';
import { useUtmCapture, UTM_KEYS } from './useUtmCapture';
import { VideoConfirmationModal } from './VideoConfirmationModal';
import { maskPhone, unmaskPhone } from '@/lib/mask';
import { WEBHOOK_URL, CTA_TEXT, CIDADE } from '@/lib/constants';

interface FormValues {
  nome: string;
  whatsapp: string;
  email: string;
  motivo: string;
  profissao: string;
}

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

const MOTIVOS = [
  'Desenvolver minha carreira profissional',
  'Melhorar minha comunicação no trabalho',
  'Vencer o medo de falar em público',
  'Me posicionar nas redes sociais',
  'Tornar-me um líder inspirador',
  'Outro motivo',
] as const;

export function AlunoForm() {
  const utms = useUtmCapture();
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      nome: '',
      whatsapp: '',
      email: '',
      motivo: '',
      profissao: '',
    },
  });

  const whatsappValue = watch('whatsapp');

  const onSubmit = async (data: FormValues) => {
    setSubmitError(null);
    setLoading(true);
    try {
      const payload = {
        nome: data.nome,
        whatsapp: unmaskPhone(data.whatsapp),
        whatsapp_formatado: data.whatsapp,
        email: data.email,
        motivo: data.motivo,
        profissao: data.profissao,
        cidade: CIDADE,
        ...utms,
        pagina:
          typeof window !== 'undefined' ? window.location.href : '',
        timestamp: new Date().toISOString(),
      };

      const res = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      // Dispara evento customizado SOMENTE após webhook confirmar
      if (typeof window !== 'undefined') {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: 'lead_gerado',
          form_name: 'hero_form',
        });
      }

      reset();
      setShowModal(true);
    } catch (err) {
      console.error('Form submit error:', err);
      setSubmitError(
        'Ocorreu um erro ao enviar. Tente novamente em alguns instantes.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form
        id="formulario"
        onSubmit={handleSubmit(onSubmit)}
        className="w-full rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-black/5 sm:p-8"
        noValidate
      >
        <h3 className="mb-1 text-center text-lg font-extrabold leading-snug text-black sm:text-xl">
          Preencha com seus dados
        </h3>
        <p className="mb-6 text-center text-sm text-black/60">
          e receba a apresentação da nossa metodologia presencial
        </p>

        <div className="space-y-4">
          <div>
            <label htmlFor="nome" className="text-xs font-semibold text-black/70">
              Nome completo *
            </label>
            <Input
              id="nome"
              type="text"
              placeholder="Seu nome completo"
              className="mt-1"
              {...register('nome', {
                required: 'Informe seu nome',
                minLength: { value: 3, message: 'Mínimo 3 caracteres' },
              })}
            />
            {errors.nome && (
              <p className="mt-1 text-xs text-red-600">{errors.nome.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="whatsapp" className="text-xs font-semibold text-black/70">
              WhatsApp para contato *
            </label>
            <Input
              id="whatsapp"
              type="tel"
              placeholder="(11) 99999-9999"
              inputMode="numeric"
              className="mt-1"
              value={whatsappValue}
              {...register('whatsapp', {
                required: 'Informe seu WhatsApp',
                validate: (v) =>
                  unmaskPhone(v).length >= 10 || 'WhatsApp inválido',
              })}
              onChange={(e) =>
                setValue('whatsapp', maskPhone(e.target.value), {
                  shouldValidate: true,
                })
              }
            />
            {errors.whatsapp && (
              <p className="mt-1 text-xs text-red-600">{errors.whatsapp.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="text-xs font-semibold text-black/70">
              E-mail *
            </label>
            <Input
              id="email"
              type="email"
              placeholder="voce@exemplo.com"
              className="mt-1"
              {...register('email', {
                required: 'Informe seu email',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email inválido',
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="motivo" className="text-xs font-semibold text-black/70">
              Por qual motivo se interessou em desenvolver sua comunicação? *
            </label>
            <Select
              id="motivo"
              className="mt-1"
              defaultValue=""
              {...register('motivo', {
                required: 'Selecione um motivo',
                validate: (v) => v !== '' || 'Selecione um motivo',
              })}
            >
              <option value="" disabled>
                Selecione
              </option>
              {MOTIVOS.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </Select>
            {errors.motivo && (
              <p className="mt-1 text-xs text-red-600">{errors.motivo.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="profissao" className="text-xs font-semibold text-black/70">
              Qual sua profissão? *
            </label>
            <Input
              id="profissao"
              type="text"
              placeholder="Ex: Advogado, Médico, Empresário..."
              className="mt-1"
              {...register('profissao', {
                required: 'Informe sua profissão',
                minLength: { value: 2, message: 'Mínimo 2 caracteres' },
              })}
            />
            {errors.profissao && (
              <p className="mt-1 text-xs text-red-600">{errors.profissao.message}</p>
            )}
          </div>

          {UTM_KEYS.map((k) => (
            <input key={k} type="hidden" name={k} value={utms[k]} readOnly />
          ))}
        </div>

        {submitError && (
          <p className="mt-4 text-center text-sm text-red-600">{submitError}</p>
        )}

        <div className="mt-6 flex justify-center">
          {loading ? (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-brand-orange/70 px-8 py-3 text-sm font-bold uppercase text-black"
            >
              <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
            </button>
          ) : (
            <FlowButton text={CTA_TEXT} variant="orange" type="submit" />
          )}
        </div>

        <p className="mt-3 text-center text-xs text-gray-400">
          🔒 Seus dados estão seguros. Sem spam.
        </p>
      </form>

      <VideoConfirmationModal
        open={showModal}
        onClose={() => setShowModal(false)}
      />
    </>
  );
}
