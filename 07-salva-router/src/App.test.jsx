import { describe, it, expect, beforeEach } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'

import { Router } from './salva-router/Router.jsx'

describe('Router', ()=>{
    beforeEach(()=>{
        cleanup()
    })

    it('should render without problems', ()=>{
        render(<Router />)
        expect(true).toBeTruthy()
    })

    it('should render 404 if no route match', ()=>{
        render(<Router />)
        expect(screen.getByText('404')).toBeTruthy()
    })
})