import { html, css, LitElement } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('steam-start-button')
export class SteamStartButton extends LitElement {
  static styles = css`
    button {
      background-image: linear-gradient(90deg, #4fc82f, #19b14e);
      border: none;
      border-radius: 2px;
      color: #fff;
      transition: all 0.3s ease;

      &[size='default'] {
        height: 46px;
        padding: 0 40px;
        line-height: 46px;
        font-size: 20px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      &[size='small'] {
        height: 60px;
        width: 60px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      ::slotted(*) {
        opacity: 0.7;
        transition: all 0.3s ease;
      }
    }

    button:hover {
      cursor: pointer;
      background-image: linear-gradient(90deg, #70d61e, #38be3c);

      ::slotted(*) {
        opacity: 1;
      }
    }
  `;

  @property()
  size: 'large' | 'default' | 'small' = 'default';

  render() {
    return html`
      <button size=${this.size}>
        <slot></slot>
      </button>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'steam-start-button': SteamStartButton;
  }
}
