import type { Question } from "../types";

export function getAnalitycs({ questions }:{ questions: Question[] }){
    let correct = 0
    let incorrect = 0
    let unanswered = 0
    questions.forEach((ques)=>{
        if (ques.isCorrectAnswer) correct++
        if (!ques.isCorrectAnswer && ques.idUserSelectedAnswer) incorrect++
        if (ques.idUserSelectedAnswer == null) unanswered++
    })
    return { correct, incorrect, unanswered }
}
