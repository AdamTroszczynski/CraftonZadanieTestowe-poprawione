class BaseButton extends HTMLElement {
  constructor() {
    super();
    this.isBlue = this.hasAttribute('is-blue');
    this.isWhite = this.hasAttribute('is-white');
    this.isSmaller = this.hasAttribute('is-smaller');
    this.withIcon = this.hasAttribute('with-icon');

    // Tworzymy przycisk
    const btn = document.createElement('button');

    // Budujemy klasy Tailwind od razu
    const classes = [
      'd-headline-h5 flex w-full cursor-pointer items-center justify-center gap-5 rounded-full uppercase duration-300 xl:w-auto',
      this.isBlue &&
        'bg-primary text-white hover:bg-primary-hovered hover:text-surface-subtle active:bg-primary-clicked active:text-surface-subtle',
      this.isWhite &&
        'bg-surface-light text-dark border border-stroke hover:text-text-on-dark active:border-surface-medium active:text-surface-medium',
      this.isSmaller ? 'px-10 py-8' : 'xl:px-13 xl:py-10 py-8',
    ]
      .filter(Boolean)
      .join(' ');

    btn.setAttribute('class', classes);

    // Slot: treść wewnętrzna komponentu
    btn.innerHTML = this.innerHTML;

    // Ikona
    if (this.withIcon) {
      const iconElement = document.createElement('img');
      iconElement.src = '/svg/arrow.svg';
      iconElement.alt = 'arrow icon';
      btn.appendChild(iconElement);
    }

    // Wstawiamy przycisk do komponentu
    this.innerHTML = '';
    this.appendChild(btn);
  }
}

customElements.define('base-button', BaseButton);
