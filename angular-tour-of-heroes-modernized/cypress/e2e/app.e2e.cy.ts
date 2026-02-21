const targetHero = 'Magneta'
const targetHeroID = 15
const newHeroName = 'SuperTest'

describe('Tour of Heroes App Testing', () =>{
    it (`should have the title 'Tour of Heroes'`, () => {
        cy.visit('/')
        cy.title().should('contain', 'Tour of Heroes')
    })

    it(`Should have title 'Top Heroes`, () => {
        cy.visit(`/dashboard`)
        cy.contains('Top Heroes')
    })

    it(`Should have title 'Hero Search`, () => {
        cy.visit(`/dashboard`)
        cy.contains('Hero Search')
    })

    // Next step is to create the dashboardSelectTargetHero Function
    it('Should select and route to (${targetHero}) Hero details', 
        dashboardSelectTargetHero
    )
    it(`Should add(${newHeroName}) in Heroes list`, heroesAddHero)

    it(`Should lead to Dashboard page`, () =>{
        cy.visit('/')
        cy.get('[data-cy="bouton-dashboard"]').click()
        cy.url().should('eq', 'http://localhost:4200/dashboard')
    })

    it(`Should lead to Heroes page`, () =>{
        cy.visit('/')
        cy.get('[data-cy="bouton-heroes"]').click()
        cy.url().should('eq', 'http://localhost:4200/heroes')
    })

    it(`should delete heroes name in heroes list`,
        heroesDeleteHero
    )

    it(`should display detailled information about the hero`,
        heroesConsultHero
    )
    it(`should be possible to go back from detailled view of a hero`, () =>{
        heroesAddHero()
        cy.contains('a', newHeroName).click()
        cy.contains('Details')
        cy.get('[data-cy="go-back"]').click()
        cy.url().should('eq', 'http://localhost:4200/heroes')
    })
    
})
function dashboardSelectTargetHero(){
    cy.visit('/dashboard')
    cy.contains('a', targetHero).click()
    // Ensuring Url routed properly
    cy.url().should('include', `/detail/${targetHeroID}`)
    cy.url().should('eq', `http://localhost:4200/detail/${targetHeroID}`)
}

function heroesAddHero() {
    cy.visit('heroes')
    cy.get('#hero-name').clear().type(newHeroName)
    cy.contains('button', 'Add Hero').click()
    cy.contains(newHeroName)
}
function heroesDeleteHero(){
    heroesAddHero()
    cy.get('[data-cy="delete-button"]').last().click()
    cy.contains(newHeroName).should('not.exist')
}
function heroesConsultHero(){
    cy.visit('/heroes')
    cy.contains('a', targetHero).click()
    // Ensuring Url routed properly
    cy.url().should('include', `/detail/${targetHeroID}`)
    cy.url().should('eq', `http://localhost:4200/detail/${targetHeroID}`)
}