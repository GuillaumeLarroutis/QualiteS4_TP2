describe('Mon premier test', () => {
  beforeEach(()=>
    cy.visit('/')
  )
  it('Visite la page d\'acceuil', () => {
    cy.contains('mini-e2e')
  })

  it('incrémenter le compteur', ()=> {
    cy.visit('/')
    cy.get('#compteur').first().should('have.text', '1')
    cy.get('#oneUp').click()
    cy.get('#compteur').should('have.text', '2')
  })

  it('reset correctement le compteur', ()=>{
    cy.visit('/')
    cy.get('#compteur').first().should('have.text', '1')
    for (let i = 0; i < Math.floor(Math.random() * 50); i++){
      cy.get('#oneUp').click()
    }
    cy.get('#compteur').first().should('not.have.text', '1')
    cy.get('#reset').click()
    cy.get('#compteur').first().should('have.text', '0')

  })
})