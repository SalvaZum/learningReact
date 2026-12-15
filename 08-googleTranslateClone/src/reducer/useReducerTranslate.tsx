import { useReducer } from "react"
import type { State, Action, FromLanguages, Languages } from "../type.d.tsx"
// valor inicial del state
const initialState: State = {
  fromLanguage: 'auto',
  toLanguage: 'es',
  textToTranslate: '',
  result: '',
  loading: false
}

function reducer(state: State, action: Action){
  const { type } = action

  if (type === 'SET_FROM_LANGUAGE'){
    return {
      ...state,
      fromLanguage: action.payload
    }
  }
  if (type === 'SET_TO_LANGUAGE'){
    return {
      ...state,
      toLanguage: action.payload
    }
  }
  if (type === 'EXCHANGE_LANGUAGES'){
    if (state.fromLanguage === 'auto') return state
    return {
      ...state,
      textToTranslate: state.result,
      result: state.textToTranslate,
      toLanguage: state.fromLanguage,
      fromLanguage: state.toLanguage,
    }
  }
  if (type === 'SET_TEXT_TO_TRANSLATE'){
    return {
      ...state,
      textToTranslate: action.payload,
      loading: true
    }
  }
  if (type === 'SET_RESULT'){
    return {
      ...state,
      result: action.payload,
      loading: false
    }
  }

  return state
}

export function useReducerTranslate(){
    const [{
      fromLanguage,
      toLanguage,
      textToTranslate,
      result,
      loading 
    }, dispatch] = useReducer(reducer, initialState)

    const changeFromLanguage = (payload: FromLanguages)=>{
        dispatch({ 
            type: 'SET_FROM_LANGUAGE', 
            payload 
        })
    }
    const changeToLanguage = (payload: Languages)=>{
        dispatch({ 
            type: 'SET_TO_LANGUAGE', 
            payload 
        })
    }
    const changeTextFromLanguage = (e: React.ChangeEvent<HTMLTextAreaElement>)=>{
        dispatch({ 
            type: 'SET_TEXT_TO_TRANSLATE', 
            payload: e.target.value 
        })
    }
    const exchangeLanguages = ()=>{
        dispatch({ 
            type: 'EXCHANGE_LANGUAGES' 
        })
    }
    const setTextResult = (payload: string)=>{
        dispatch({
            type: 'SET_RESULT',
            payload
        })
    }
 
    return { 
        fromLanguage,
        toLanguage,
        textToTranslate,
        result,
        loading,
        changeFromLanguage, 
        changeToLanguage, 
        changeTextFromLanguage, 
        exchangeLanguages,
        setTextResult 
    }
}