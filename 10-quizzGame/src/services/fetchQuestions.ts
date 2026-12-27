export function fetchQuestions(){
  return fetch('http://localhost:5173/data.json')
    .then(res=>{
      if (!res.ok) throw new Error('Error en el fetch')
      return res.json()
    })
    .then(data => data)
}
