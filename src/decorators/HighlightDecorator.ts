/**
 * Патерн Decorator (Декоратор)
 * Клас для додавання виділення до блоків резюме.
 */

import {IBlock} from '../blocks/BlockFactory';

export class HighlightDecorator implements IBlock {
  private wrappedBlock: IBlock;

  constructor(block: IBlock) {
    this.wrappedBlock = block;
  }

  render(): HTMLElement {
    // Викликаємо render() на обгорнутому блоці
    const element = this.wrappedBlock.render();

    // Додаємо клас 'highlight' до елемента
    element.classList.add('highlight');

    // Повертаємо модифікований елемент
    return element;
  }
}
