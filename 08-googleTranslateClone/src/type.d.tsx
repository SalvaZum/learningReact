import { SUPPORTED_LANGUAGES, AUTO_LANGUAGE } from "./constants.tsx"
// tipos
export type Languages = keyof typeof SUPPORTED_LANGUAGES
export type AutoLanguage = typeof AUTO_LANGUAGE
export type FromLanguages = Languages | AutoLanguage
// interface del estado
export interface State{
  fromLanguage: FromLanguages
  toLanguage: Languages
  textToTranslate: string
  result: string
  loading: boolean
}
// type del action
// tiene varias versiones para pasar lo necesario
export type Action = {type: 'SET_FROM_LANGUAGE', payload: FromLanguages} 
|{type: 'SET_TO_LANGUAGE', payload: Languages}
|{type: 'EXCHANGE_LANGUAGES'}
|{type: 'SET_TEXT_TO_TRANSLATE', payload: string}
|{type: 'SET_RESULT', payload: string}

export type PropsSelector = {
    type: string
    action: (value: FromLanguages ) => void
    value: string,
} | {
    type: string
    action: (value: Languages ) => void
    value: string,
} 
export interface PropTextarea {
    type: string
    value?: string
    action?: (value: React.ChangeEvent<HTMLTextAreaElement>) => void  
    placeholder: string,
    loading?: boolean
}
