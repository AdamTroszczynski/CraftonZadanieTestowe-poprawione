class TheHeader extends HTMLElement {
  constructor() {
    super();
    this.isMenuOpen = false;

    this.innerHTML = `
      <header class="sticky top-0 z-50 w-full">
        <div class="border-stroke-light 3xl:px-18 relative z-30 flex items-center justify-between border-b bg-white px-11 py-8 xl:py-9 2xl:px-16">
          <img src="/svg/logo.svg" alt="company logo" >
          <nav class="3xl:gap-12 hidden gap-7 xl:flex 2xl:gap-11" aria-label="desktopNavigation">
            <link-button link="#home" is-active>Home</link-button>
            <link-button with-arrow>O nas</link-button>
            <link-button link="#textInvestments" with-arrow>Nasze Inwestycje</link-button>
            <link-button link="#textTutorials">Poradnik</link-button>
            <link-button link="#contact">Wynajmij</link-button>
          </nav>
          <base-button is-blue is-smaller with-icon class="hidden xl:flex">Kontakt</base-button>
          <button class="xl:hidden menu-btn"><img src="/svg/menu.svg""</button>
        </div>

        <nav class="shadow-base absolute right-0 left-0 z-10 flex w-full flex-col gap-10 bg-white px-11 py-10 transition-transform duration-500 ease-in-out xl:hidden mobile-nav" style="transform: translateY(-400px);">
          <div class="flex flex-col gap-7">
            <link-button link="#home">Home</link-button>
            <link-button link="#textInvestments" with-arrow>O nas</link-button>
            <link-button with-arrow>Nasze Inwestycje</link-button>
            <link-button link="#textTutorials">Poradnik</link-button>
            <link-button link="#contact">Wynajmij</link-button>
          </div>
          <div class="w-full">
            <base-button is-blue with-icon>Kontakt</base-button>
          </div>
        </nav>
      </header>
    `;
  }

  connectedCallback() {
    this.menuBtn = this.querySelector('.menu-btn');
    this.mobileNav = this.querySelector('.mobile-nav');

    this.menuBtn.addEventListener('click', () => {
      this.isMenuOpen = !this.isMenuOpen;
      this.updateMobileMenu();
    });

    this.querySelectorAll('.mobile-nav link-button').forEach((link) => {
      link.addEventListener('click', () => {
        this.isMenuOpen = false;
        this.updateMobileMenu();
      });
    });
  }

  updateMobileMenu() {
    if (this.isMenuOpen) {
      this.mobileNav.style.transform = 'translateY(0)';
    } else {
      this.mobileNav.style.transform = 'translateY(-400px)';
    }
  }
}

customElements.define('the-header', TheHeader);
