class LinkButton extends HTMLElement {
  constructor() {
    super();

    this.link = this.getAttribute('link') || '#';
    this.isActive = this.hasAttribute('is-active');
    this.withArrow = this.hasAttribute('with-arrow');

    // Tworzymy <a> bez shadow DOM
    const wrapper = document.createElement('a');
    wrapper.setAttribute('href', this.link);
    wrapper.setAttribute(
      'class',
      `xl:d-headline-h5 d-headline-h4 hover:text-text active:stroke-on-dark flex cursor-pointer items-center uppercase ${
        this.isActive ? 'text-primary' : 'text-dark'
      }`
    );

    // Wstawiamy treść komponentu jako slot
    wrapper.innerHTML = this.innerHTML; // wstawia wszystko, co jest między tagami

    // Dodajemy strzałkę, jeśli potrzebna
    if (this.withArrow) {
      const iconElement = document.createElement('img');
      iconElement.src = '/svg/navArrow.svg';
      iconElement.alt = 'arrow icon';
      wrapper.appendChild(iconElement);
    }

    // Czyścimy zawartość komponentu i wstawiamy <a>
    this.innerHTML = '';
    this.appendChild(wrapper);
  }
}

customElements.define('link-button', LinkButton);
