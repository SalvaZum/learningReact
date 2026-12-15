import { useChangePath } from "../hook/changePath.jsx"
import { Children } from "react"

export function Router({ children = [], defaultComponent: DefaultComponent = ()=><h1>404</h1> }){
  const { currentPath } = useChangePath()

  const routesFromChildren = Children.map( children, ({ props, type })=> {
    const { name } = type
    const isRoute = name === 'Route'
    
    return isRoute ? props : null
  })

  const Page = routesFromChildren.find( ({ path }) => path === currentPath)?.element

  return Page ? Page : <DefaultComponent />
}