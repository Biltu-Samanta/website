
import BasePage from './BaseHeaderPage';

class Header extends BasePage {
  verifyDropdownSections(navItemName) {
    this.getElement('[data-testid="Navbar-main"] a')
      .contains(navItemName)
      .should('be.visible')
      .trigger('mouseover');
    this.getElement('[data-testid="Flyout-main"]').should('exist').and('be.visible');
  }

  verifyDocsDropdown() {
    this.verifyDropdownSections('Docs');
  }

  verifyToolsDropdown() {
    this.verifyDropdownSections('Tools');
  }

  verifyCommunityDropdown() {
    this.verifyDropdownSections('Community');
  }

  verifyMobileNavCloseButton(width) {
    cy.viewport(width, 800);
    this.visit();
    this.getElement('button[aria-label="Open Menu"]').should('be.visible').click();

    this.getElement('[data-testid="MobileNav-Logo"]').should('be.visible');
    this.getElement('[data-testid="MobileNav-button"]').should('be.visible');
    this.getElement('button[aria-label="Close menu"]').should('be.visible');

    cy.window().then((win) => {
      const logo = win.document.querySelector('[data-testid="MobileNav-Logo"]');
      const actionGroup = win.document.querySelector('[data-testid="MobileNav-button"]');
      const closeButton = win.document.querySelector('button[aria-label="Close menu"]');
      const headerRow = actionGroup?.parentElement;
      const menuOverlay = actionGroup?.closest('.fixed');

      expect(logo, 'MobileNav-Logo should exist').to.not.be.null;
      expect(actionGroup, 'MobileNav-button should exist').to.not.be.null;
      expect(closeButton, 'Close menu button should exist').to.not.be.null;
      expect(headerRow, 'Header flex row should exist').to.not.be.null;
      expect(menuOverlay, 'Mobile menu overlay should exist').to.not.be.null;

      const logoRect = logo.getBoundingClientRect();
      const actionGroupRect = actionGroup.getBoundingClientRect();
      const closeRect = closeButton.getBoundingClientRect();
      const headerRect = headerRow.getBoundingClientRect();

      expect(actionGroupRect.left).to.be.at.least(logoRect.right - 1);
      expect(closeRect.right).to.be.at.most(headerRect.right + 1);
      expect(closeRect.right).to.be.at.most(win.innerWidth);
      expect(menuOverlay.scrollWidth).to.be.at.most(menuOverlay.clientWidth + 1);
    });

    this.getElement('button[aria-label="Close menu"]').click();
    this.getElement('[data-testid="MobileNav-button"]').should('not.exist');
  }
}

export default Header;
