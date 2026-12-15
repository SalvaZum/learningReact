import { SelectorLanguage } from './components/SelectorLanguage.tsx'
import { Textarea } from './components/Textarea.tsx'
import { useReducerTranslate } from './reducer/useReducerTranslate.tsx'
import { useEffect } from 'react'
import { translateText } from './services/translate.ts'
import { useDebounce } from './reducer/useDebounceText.tsx'
import './App.css'

function App() {
  const { fromLanguage, toLanguage, textToTranslate, result, loading, changeFromLanguage, changeToLanguage, changeTextFromLanguage, exchangeLanguages, setTextResult } = useReducerTranslate()

  const debouncedText = useDebounce(textToTranslate)

  useEffect(() => {
    if (debouncedText === '') return

    translateText({ fromLanguage, toLanguage, text: debouncedText })
      .then(result => {
        if (result == null) return
        setTextResult(result)
      })
      .catch(() => { setTextResult('Error') })
  }, [debouncedText, fromLanguage, toLanguage])

  return (
    <>
      <main>
        <h1>Google Translate Clone</h1>

        <div className='flex items-center justify-center gap-4 w-full'>
          <div className='flex flex-col'>
            <SelectorLanguage 
              type='from'
              action={changeFromLanguage} 
              value={fromLanguage} 
            />
            {fromLanguage}
            <Textarea
              type='from'
              action={changeTextFromLanguage}
              placeholder='Introducir texto'
            />
          </div>

          <button 
            type='button' 
            className='bg-slate-800 px-3 h-fit rounded-2xl'
            onClick={exchangeLanguages}
          >Intercambiar</button>

          <div className='flex flex-col'>
            <SelectorLanguage 
              type='to'
              action={changeToLanguage} 
              value={toLanguage} 
            />
            {toLanguage}
            <Textarea
              type='to'
              value={result}
              placeholder='Traducción'
              loading={loading}
            />
          </div>
        </div>
      </main>
    </>
  )
}

export default App
