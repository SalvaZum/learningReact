function navegation(href){
  window.history.pushState({}, '', href)
  const pushState = new Event('pushstate')
  window.dispatchEvent(pushState)
}

export function Link({ path, target, children, ...prop }){

    const handleAncor = (e)=>{
        const isMainButton = e.button === 0 // boton principal
        const isModifiedEvent = e.metaKey || e.altKey || e.ctrlKey || e.shiftKey // controles especiales
        const isManagableEvent = target === undefined || target === '_self' // es '_self' o no esta definido

        if (isMainButton && isManagableEvent && !isModifiedEvent){
            e.preventDefault(); 
            navegation(path)
        }
    }

    return <a onClick={handleAncor} href={path} target={target} {...prop}>{children}</a>
}