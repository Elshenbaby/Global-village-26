import { useState, type FormEvent, type ChangeEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { eventConfig } from '../data/event'
import { universities, majors, referralSources, paymentMethods } from '../data/universities'
import { submitRegistration } from '../lib/submitRegistration'
import { fadeUp } from '../utils/animations'
import RegisterThankYou from './RegisterThankYou'

type FormState = {
  firstName: string
  lastName: string
  age: string
  phone: string
  email: string
  university: string
  major: string
  city: string
  facebook: string
  aiesecer: string
  referralSource: string
  promoCode: string
  hasReferral: boolean
  refFirstName: string
  refLastName: string
  refPhone: string
  refUniversity: string
  paymentMethod: string
}

const initialState: FormState = {
  firstName: '',
  lastName: '',
  age: '',
  phone: '',
  email: '',
  university: '',
  major: '',
  city: '',
  facebook: '',
  aiesecer: '',
  referralSource: '',
  promoCode: '',
  hasReferral: false,
  refFirstName: '',
  refLastName: '',
  refPhone: '',
  refUniversity: '',
  paymentMethod: '',
}

const steps = ['Personal Info', 'Promo Code', 'Payment'] as const

export default function Register() {
  const [step, setStep] = useState(0)
  const [form, setForm] = useState<FormState>(initialState)
  const [receipt, setReceipt] = useState<File | null>(null)
  const [cv, setCv] = useState<File | null>(null)
  const [studentProof, setStudentProof] = useState<File | null>(null)
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submittedEmail, setSubmittedEmail] = useState('')
  const [submitError, setSubmitError] = useState('')

  const price = form.hasReferral ? eventConfig.referralPrice : eventConfig.price

  const update = (field: keyof FormState, value: string | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validateStep = (currentStep: number): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {}

    if (currentStep === 0) {
      if (!form.firstName.trim()) nextErrors.firstName = 'Required'
      if (!form.lastName.trim()) nextErrors.lastName = 'Required'
      if (!form.age.trim()) nextErrors.age = 'Required'
      if (!form.phone.trim()) nextErrors.phone = 'Required'
      if (!form.email.trim() || !form.email.includes('@')) nextErrors.email = 'Valid email required'
      if (!form.university) nextErrors.university = 'Required'
      if (!form.referralSource) nextErrors.referralSource = 'Required'
      if (form.hasReferral) {
        if (!form.refFirstName.trim()) nextErrors.refFirstName = 'Required'
        if (!form.refLastName.trim()) nextErrors.refLastName = 'Required'
        if (!form.refPhone.trim()) nextErrors.refPhone = 'Required'
        if (!form.refUniversity) nextErrors.refUniversity = 'Required'
      }
    }

    if (currentStep === 2) {
      if (!form.paymentMethod) nextErrors.paymentMethod = 'Required'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const next = () => {
    if (validateStep(step)) setStep((s) => Math.min(s + 1, steps.length - 1))
  }

  const resetForm = () => {
    setForm(initialState)
    setReceipt(null)
    setCv(null)
    setStudentProof(null)
    setStep(0)
    setErrors({})
    setSubmitError('')
    setSubmitted(false)
    setSubmittedEmail('')
  }

  const handleRegisterAnother = () => {
    resetForm()
    window.scrollTo({ top: document.getElementById('register')?.offsetTop ?? 0, behavior: 'smooth' })
  }

  const prev = () => setStep((s) => Math.max(s - 1, 0))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validateStep(step)) return
    if (step < steps.length - 1) {
      next()
      return
    }

    if (!receipt) {
      setSubmitError('Please upload your payment receipt screenshot.')
      return
    }

    setSubmitting(true)
    setSubmitError('')

    try {
      const data = new FormData()
      data.append('First Name', form.firstName)
      data.append('Last Name', form.lastName)
      data.append('Age', form.age)
      data.append('Phone Number', form.phone)
      data.append('Email', form.email)
      data.append('University', form.university)
      data.append('Major', form.major)
      data.append('City', form.city)
      data.append('Facebook Profile Link', form.facebook)
      data.append('AIESECer', form.aiesecer)
      data.append('How did you hear about the event?', form.referralSource)
      data.append('Promo code', form.promoCode)
      data.append('Which payment method do you prefer?', form.paymentMethod)
      data.append('Has Referral', form.hasReferral ? 'Yes' : 'No')
      if (form.hasReferral) {
        data.append('Referral First Name', form.refFirstName)
        data.append('Referral Last Name', form.refLastName)
        data.append('Referral Phone Number', form.refPhone)
        data.append('Referral University', form.refUniversity)
      }
      data.append('Payment Receipt', receipt)
      if (cv) data.append('CV', cv)
      if (studentProof) data.append('Student Proof', studentProof)

      await submitRegistration(data)
      setSubmittedEmail(form.email)
      setSubmitted(true)
      setForm(initialState)
      setReceipt(null)
      setCv(null)
      setStudentProof(null)
      setStep(0)
      window.scrollTo({ top: document.getElementById('register')?.offsetTop ?? 0, behavior: 'smooth' })
    } catch {
      setSubmitError('Something went wrong. Please try again or contact us.')
    } finally {
      setSubmitting(false)
    }
  }

  const field = (
    key: keyof FormState,
    label: string,
    type = 'text',
    placeholder?: string,
  ) => (
    <div>
      <label className="mb-1 block text-sm font-medium text-gv-dark">{label}</label>
      <input
        type={type}
        value={form[key] as string}
        onChange={(e) => update(key, e.target.value)}
        placeholder={placeholder ?? label}
        className={`gv-input ${errors[key] ? 'error' : ''}`}
      />
      {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
    </div>
  )

  const select = (
    key: keyof FormState,
    label: string,
    options: readonly string[],
    placeholder: string,
  ) => (
    <div>
      <label className="mb-1 block text-sm font-medium text-gv-dark">{label}</label>
      <select
        value={form[key] as string}
        onChange={(e) => update(key, e.target.value)}
        className={`gv-input ${errors[key] ? 'error' : ''}`}
      >
        <option value="">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      {errors[key] && <p className="mt-1 text-xs text-red-500">{errors[key]}</p>}
    </div>
  )

  const fileInput = (
    label: string,
    file: File | null,
    onChange: (e: ChangeEvent<HTMLInputElement>) => void,
    required = false,
  ) => (
    <div>
      <label className="mb-1 block text-sm font-medium text-gv-dark">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type="file"
        accept="image/*,.pdf,.doc,.docx"
        onChange={onChange}
        className="gv-input file:mr-3 file:rounded-lg file:border-0 file:bg-gv-purple file:px-4 file:py-2 file:text-sm file:text-white"
      />
      {file && <p className="mt-1 text-xs text-gv-muted">{file.name}</p>}
    </div>
  )

  return (
    <section id="register" className="relative overflow-hidden py-24 md:py-32">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: 'url(/assets/bg-pattern1.webp)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-gv-teal/5 via-white to-gv-purple/5" />

      <div className="relative mx-auto max-w-4xl px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12 text-center"
        >
          <h2 className="gv-section-title mb-4 text-4xl text-gv-dark md:text-5xl">
            Register for Global Village
          </h2>
          <p className="text-gv-muted">Join the celebration of cultures and diversity!</p>
        </motion.div>

        {submitted ? (
          <RegisterThankYou email={submittedEmail} onRegisterAnother={handleRegisterAnother} />
        ) : (
          <>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-lg"
            >
              <h3 className="mb-4 text-center text-xl font-bold text-gv-dark">Payment Methods</h3>
              <div className="flex flex-wrap items-center justify-center gap-8">
                <div className="text-center">
                  <img src="/assets/Vodafone_2017_logo.svg.webp" alt="Vodafone Cash" className="mx-auto h-12" />
                  <p className="mt-2 text-sm text-gv-muted">{eventConfig.payment.vodafoneNumber}</p>
                </div>
                <div className="text-center">
                  <img src="/assets/PAY-MOB-1024x628.webp" alt="PayMob" className="mx-auto h-12" />
                  <a
                    href={eventConfig.payment.paymobUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-sm font-semibold text-gv-purple hover:underline"
                  >
                    Pay with PayMob
                  </a>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-gv-purple">InstaPay</p>
                  <p className="mt-2 text-sm text-gv-muted">{eventConfig.payment.instapay}</p>
                </div>
              </div>
            </motion.div>

            <motion.form
              onSubmit={handleSubmit}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-2xl border border-gray-100 bg-white p-6 shadow-xl md:p-10"
            >
          {/* Progress */}
          <div className="mb-8">
            <p className="mb-4 text-center text-sm font-medium text-gv-muted">
              Step {step + 1} of {steps.length}
            </p>
            <div className="flex justify-center gap-2">
              {steps.map((label, i) => (
                <div key={label} className="flex flex-col items-center gap-1">
                  <div
                    className={`h-2 w-16 rounded-full transition md:w-24 ${
                      i <= step ? 'bg-gv-purple' : 'bg-gray-200'
                    }`}
                  />
                  <span className={`text-xs ${i === step ? 'font-semibold text-gv-purple' : 'text-gv-muted'}`}>
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div
                key="step0"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="grid gap-4 md:grid-cols-2"
              >
                {field('firstName', 'First Name')}
                {field('lastName', 'Last Name')}
                {field('age', 'Age', 'number')}
                {field('phone', 'Phone Number', 'tel')}
                <div className="md:col-span-2">{field('email', 'Email', 'email')}</div>
                {select('university', 'University', universities, 'Select campus')}
                {select('major', 'Major', majors, 'Select major')}
                {field('city', 'City')}
                {field('facebook', 'Facebook Profile Link', 'url')}
                {select('aiesecer', 'Are you an AIESECer?', ['yes', 'no'], 'Select')}
                {select('referralSource', 'How did you hear about the event?', referralSources, 'Select source')}

                <div className="md:col-span-2">
                  {fileInput('Upload Your CV (PDF, DOC, DOCX) - Optional', cv, (e) => setCv(e.target.files?.[0] ?? null))}
                </div>

                <div className="md:col-span-2">
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gv-purple/20 bg-gv-purple/5 p-4">
                    <input
                      type="checkbox"
                      checked={form.hasReferral}
                      onChange={(e) => update('hasReferral', e.target.checked)}
                      className="h-5 w-5 accent-gv-purple"
                    />
                    <span className="text-sm font-medium text-gv-dark">
                      Add a referral and pay for both by the price of one ({eventConfig.referralPrice}{' '}
                      {eventConfig.currency} total)
                    </span>
                  </label>
                </div>

                {form.hasReferral && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="grid gap-4 md:col-span-2 md:grid-cols-2"
                  >
                    <p className="md:col-span-2 font-semibold text-gv-purple">Referral Information</p>
                    {field('refFirstName', 'Referral First Name')}
                    {field('refLastName', 'Referral Last Name')}
                    {field('refPhone', 'Referral Phone', 'tel')}
                    {select('refUniversity', 'Referral University', universities, 'Select campus')}
                  </motion.div>
                )}
              </motion.div>
            )}

            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="mx-auto max-w-md space-y-4"
              >
                <h4 className="text-center text-lg font-semibold text-gv-dark">Promo Code (Optional)</h4>
                <p className="text-center text-sm text-gv-muted">
                  If you have a promo code, enter it below to get a discount
                </p>
                {field('promoCode', 'Promo Code')}
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="rounded-xl bg-gv-purple/5 p-6 text-center">
                  <p className="text-lg font-bold text-gv-purple">
                    Pay Now — {price} {eventConfig.currency}
                  </p>
                  <p className="mt-2 text-sm text-gv-muted">
                    Send money to: <strong>{eventConfig.payment.instapay}</strong>
                  </p>
                </div>

                {select('paymentMethod', 'Payment Method', paymentMethods, 'Select payment method')}

                {fileInput(
                  'Upload Payment Receipt Screenshot',
                  receipt,
                  (e) => setReceipt(e.target.files?.[0] ?? null),
                  true,
                )}

                {fileInput(
                  'Upload Student Proof (Required for GVONUS)',
                  studentProof,
                  (e) => setStudentProof(e.target.files?.[0] ?? null),
                )}

                {submitError && <p className="text-center text-sm text-red-500">{submitError}</p>}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 flex justify-between gap-4">
            <button
              type="button"
              onClick={prev}
              disabled={step === 0}
              className="gv-btn-secondary disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="gv-btn-primary disabled:opacity-60"
            >
              {submitting ? 'Submitting...' : step === steps.length - 1 ? 'Submit Registration' : 'Next'}
            </button>
          </div>
        </motion.form>
          </>
        )}
      </div>
    </section>
  )
}
