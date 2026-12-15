import OpenAI from 'openai'
import { type FromLanguages, type Languages, SUPPORTED_LANGUAGES } from '../constants.tsx'

const apiKey = import.meta.env.VITE_GROQ_API

const client = new OpenAI({
  apiKey,
  baseURL: 'https://api.groq.com/openai/v1',
  dangerouslyAllowBrowser: true
})

interface PropsPrompt {
  fromLanguage: FromLanguages
  toLanguage: Languages
  text: string
}

export async function translateText({ fromLanguage, toLanguage, text }: PropsPrompt) {
  if (fromLanguage === toLanguage) return text

  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    {
      role: 'system',
      content:
        'You are a AI that translates text. You receive a text from the user. Do not answer, just translate the text. The original language is surrounded by `{{` and `}}`. You can also recive {{auto}} which means that you have to detect the language. The language you translate to is surrounded by `[[` and `]].`'
    },
    {
      role: 'user',
      content: 'Hola mundo {{Español}} [[English]]'
    },
    {
      role: 'assistant',
      content: 'Hello world'
    },
    {
      role: 'user',
      content: 'How are you? {{auto}} [[Deutsch]]'
    },
    {
      role: 'assistant',
      content: 'Wie geht es dir?'
    },
    {
      role: 'user',
      content: 'Bon dia, com estas? {{auto}} [[Español]]'
    },
    {
      role: 'assistant',
      content: 'Buenos días, ¿cómo estás?'
    }
  ]

  const fromCode = fromLanguage === 'auto' ? 'auto' : SUPPORTED_LANGUAGES[fromLanguage]
  const toCode = SUPPORTED_LANGUAGES[toLanguage]

  const completion = await client.chat.completions.create({
    model: 'openai/gpt-oss-20b',
    messages: [
      ...messages,
      {
        role: 'user',
        content: `${text} {{${fromCode}}} [[${toCode}]]`
      }
    ]
  })

  return completion.choices[0]?.message?.content
}