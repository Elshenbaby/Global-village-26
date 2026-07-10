import { eventConfig } from '../data/event'

export type RegistrationPayload = Record<string, string | File | boolean>

export async function submitRegistration(formData: FormData): Promise<void> {
  const response = await fetch(eventConfig.googleScriptUrl, {
    method: 'POST',
    body: formData,
    mode: 'no-cors',
  })

  // no-cors returns opaque response; treat as success if no network error
  if (response.type === 'opaque' || response.ok) {
    return
  }

  throw new Error('Registration submission failed. Please try again.')
}
