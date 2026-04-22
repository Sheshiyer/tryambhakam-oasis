// Tryambakam OASIS - Footer Component
import { Component } from '../base/Component';

export class Footer extends Component {
  constructor() {
    super({ id: 'footer' });
  }

  protected createElement(): HTMLElement {
    const footer = document.createElement('footer');
    footer.className = 'footer';
    return footer;
  }

  protected renderContent(): void {
    this.element.innerHTML = `
      <div class="footer__content">
        <div class="footer__brand">
          <h3 class="footer__title">TRYAMBAKAM OASIS</h3>
          <p class="footer__tagline">Where the witness meets the witnessed</p>
        </div>
        <nav class="footer__nav">
          <div class="footer__section">
            <h4 class="footer__heading">Experiences</h4>
            <ul class="footer__links">
              <li><a href="#plumber">The Plumber</a></li>
              <li><a href="#treasure">Infinite Treasure Hunt</a></li>
              <li><a href="#consultation">Walk with a Guide</a></li>
            </ul>
          </div>
          <div class="footer__section">
            <h4 class="footer__heading">Pathways</h4>
            <ul class="footer__links">
              <li><a href="#witness">Witness Yourself</a></li>
              <li><a href="#integration">Self Integration</a></li>
              <li><a href="#engines">Thirteen Engines</a></li>
            </ul>
          </div>
          <div class="footer__section">
            <h4 class="footer__heading">Connect</h4>
            <ul class="footer__links">
              <li><a href="mailto:hello@tryambakam.oasis">Contact</a></li>
              <li><a href="#newsletter">Newsletter</a></li>
              <li><a href="#community">Community</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div class="footer__bottom">
        <p class="footer__copyright">© 2024 Tryambakam OASIS. All rights reserved.</p>
        <p class="footer__philosophy">
          Three-body coordination is not a destination. It is the recursive loop of witnessing.
        </p>
      </div>
    `;
  }
}

