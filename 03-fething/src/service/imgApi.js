export const getImg = ({ word })=>{
    return fetch(`https://cataas.com/cat/says/${word}?position=center&font=Impact&fontSize=50&fontColor=%23fff&fontBackground=none`)
      .then(res => {
        if (!res.ok) throw new Error('Error al cargar la imagen')
        return res
      })
      .then(data => {
        return data.url
      })
      .catch(err => console.error(err))
}