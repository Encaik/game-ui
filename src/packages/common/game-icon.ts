import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

// 定义支持的图标类型（根据你的 SVG 文件列表扩展）
type IconType = 'steam-play' | 'steam-fixed'; // 示例类型

@customElement('game-icon')
export class GameIcon extends LitElement {
  // 图标类型属性（必传，指定显示哪个图标）
  @property({ type: String }) type!: IconType;

  static styles = css`
    :host {
      display: inline-flex;
      width: 1em;
      height: 1em;
      vertical-align: middle;
      line-height: 1rem;
    }

    svg {
      /* 继承宿主的尺寸，确保填充容器 */
      width: 100%;
      height: 100%;
      /* 允许通过 color 属性控制图标颜色（继承文本颜色） */
      fill: currentColor;
      stroke: currentColor;
    }
  `;

  // 根据 type 渲染对应的 SVG
  render() {
    switch (this.type) {
      case 'steam-play':
        return html`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 775.25 893.89">
            <path
              d="M0,31.54v830.82c0,24.3,26.35,39.44,47.34,27.2l712.27-415.15c20.84-12.14,20.84-42.24.01-54.4L47.36,4.34C26.37-7.91,0,7.23,0,31.54Z"
            />
          </svg>
        `;
      case 'steam-fixed':
        return html`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 861.57 861.08">
            <path
              d="M303.27,461.75l-98.94,97.12C-16.79,494.46-16.96,750.88,15.4,727.58c26.26-18.9,96.03-105.04,159.94-40.87,63.92,64.17-11.65,133.24-33.51,157.73-30.6,34.28,225.45,34.28,161.44-186.45l92.25-99.12-92.25-97.12Z"
            />
            <path
              d="M558.3,399.32l98.94-97.12c221.13,64.42,221.29-192,188.94-168.71-26.27,18.91-96.04,105.04-159.95,40.87-63.91-64.17,11.65-133.24,33.51-157.72,30.6-34.28-225.45-34.28-161.44,186.45l-92.25,99.11,92.25,97.12Z"
            />
            <path
              d="M558.3,430.54h-64.01l-192.04-192.13-64.01-128.22L110.22,46.4l-64.02,63.79,64.02,128.44,128.02,63.57,192.04,192.26v63.91l320.06,288.26,95.84-96.5s-282.88-319.59-287.88-319.59Z"
            />
          </svg>
        `;
      // 其他图标类型...
      default:
        console.warn(`未知图标类型: ${this.type}`);
        return html``;
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'game-icon': GameIcon;
  }
}
