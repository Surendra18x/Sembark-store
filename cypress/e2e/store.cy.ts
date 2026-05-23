describe('Sembark Store', () => {
  it('should load home page and navigate to product detail', () => {
    cy.visit('/')
    cy.contains('Filter by Category').should('be.visible')
    
    // Click on the first product card
    cy.get('a[href*="/product/"]').first().click()
    
    // Check if detail page loaded
    cy.url().should('include', '/product/')
    cy.contains('Add to My Cart').should('be.visible')
    
    // Add to cart
    cy.get('button').contains('Add to My Cart').click()
    
    // Check cart count in footer
    cy.contains('Cart (1)').should('be.visible')
    
    // Go to cart page
    cy.get('a').contains('Cart (1)').click()
    cy.url().should('include', '/cart')
    cy.contains('Your Cart').should('be.visible')
    
    // Remove from cart
    cy.get('button').contains('Remove').click()
    cy.contains('Your cart is empty.').should('be.visible')
  })
})
