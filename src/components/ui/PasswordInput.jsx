import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { FormInput } from './FormInput.jsx'
import { Icon } from './Icon.jsx'

export function PasswordInput({ label, inputClassName = '', ...props }) {
  const { t } = useTranslation('common')
  const [visible, setVisible] = useState(false)

  return (
    <FormInput
      {...props}
      label={label}
      type={visible ? 'text' : 'password'}
      inputClassName={`font-mono placeholder:font-sans ${inputClassName}`}
      suffix={
        <button
          type="button"
          className="flex rounded p-1 text-muted hover:text-ink"
          aria-label={t(visible ? 'hide' : 'show', { label: label.toLowerCase() })}
          onClick={() => setVisible(!visible)}
        >
          <Icon className="size-5 overflow-hidden text-[20px]">{visible ? 'visibility_off' : 'visibility'}</Icon>
        </button>
      }
    />
  )
}
