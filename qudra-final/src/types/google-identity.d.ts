declare global {
  interface GoogleCredentialResponse {
    credential?: string
    select_by?: string
    clientId?: string
  }

  interface GoogleIdConfiguration {
    client_id: string
    callback: (response: GoogleCredentialResponse) => void
    auto_select?: boolean
    cancel_on_tap_outside?: boolean
    ux_mode?: 'popup' | 'redirect'
    locale?: string
    use_fedcm_for_prompt?: boolean
  }

  interface GoogleButtonConfiguration {
    type?: 'standard' | 'icon'
    theme?: 'outline' | 'filled_blue' | 'filled_black'
    size?: 'large' | 'medium' | 'small'
    text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
    shape?: 'rectangular' | 'pill' | 'circle' | 'square'
    logo_alignment?: 'left' | 'center'
    width?: number | string
    locale?: string
  }

  interface GoogleAccountsId {
    initialize: (config: GoogleIdConfiguration) => void
    renderButton: (parent: HTMLElement, options: GoogleButtonConfiguration) => void
    disableAutoSelect: () => void
    cancel: () => void
    prompt: (listener?: unknown) => void
  }

  interface Window {
    google?: {
      accounts: {
        id: GoogleAccountsId
      }
    }
  }
}

export {}
