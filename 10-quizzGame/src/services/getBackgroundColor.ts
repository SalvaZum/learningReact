import type { Question } from "../types";

export function getBackgroundColor(question: Question, index: number){
  const isCorrect = question.isCorrectAnswer
  const idCorrectAnswer = question.idCorrectAnswer
  const idUserSelectedAnswer = question.idUserSelectedAnswer

  // no hay respuesta
  if(idUserSelectedAnswer == null) return 'transparent'
  // el indice coincide con la respuesta, y acertó
  if(index === idCorrectAnswer && isCorrect) return 'bg-green-600'
  // el indice NO coincide con la resuesta, y el usuario puso eso
  if(index !== idCorrectAnswer && index === idUserSelectedAnswer ) return 'bg-red-600'
  if(index === idCorrectAnswer && !isCorrect ) return 'bg-green-600/30'
}
