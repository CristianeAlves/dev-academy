interface Curso {
  id: number;
  nivel: string;
  nome: string;
  descricao: string;
}

class Catalogo {
  private container: HTMLElement | null;
  private searchInput: HTMLInputElement | null;
  private todosCursos: Curso[] = [];

  constructor() {
    this.container = document.getElementById("cursosGrid");
    this.searchInput = document.getElementById(
      "filter-input",
    ) as HTMLInputElement;

    if (this.container) {
      this.init();
    }
  }

  private async init(): Promise<void> {
    console.log("Inicializando init...");
    try {
      const response = await fetch("./cursos.json");
      if (!response.ok) throw new Error("Erro ao carregar dados");

      this.todosCursos = await response.json();
      this.render(this.todosCursos);
      this.setupFilter();
    } catch (error) {
      console.error("Erro ao inicializar:", error);
      if (this.container) {
        this.container.innerHTML = `<p>Erro ao carregar os cursos.</p>`;
      }
    }
  }

  private setupFilter(): void {
    this.searchInput?.addEventListener("input", () => {
      const query = this.searchInput?.value.toLowerCase() || "";
      const filtered = this.todosCursos.filter(
        (curso) =>
          curso.nivel.toLowerCase().includes(query) ||
          curso.nome.toLowerCase().includes(query),
      );
      this.render(filtered);
    });
  }

  private render(cursos: Curso[]): void {
    console.log("Renderizando cursos:", cursos);
    if (!this.container) return;

    if (cursos.length === 0) {
      this.container.innerHTML = `<p class="empty-msg">Nenhum curso encontrado</p>`;
      return;
    }

    this.container.innerHTML = cursos
      .map(
        (curso) => `
        <article class="plan-card">
          <div class="card-header">
            <span class="label">${curso.nivel}</span>
            <h3>${curso.nome}</h3>
          </div>
          <div class="card-body">
            <p>${curso.descricao}</p>
          </div>
          
          <button class="btn-primary">Saber mais</button>
        </article>`,
      )
      .join("");
  }
}

class MenuNavigation {
  private btn: HTMLElement | null;
  private menu: HTMLElement | null;

  constructor() {
    this.btn = document.getElementById("btnMenu") as HTMLButtonElement;
    this.menu = document.getElementById("menuLinks") as HTMLElement;

    if (this.btn && this.menu) {
      this.bindEvents();
    }
  }

  private bindEvents(): void {
    this.btn?.addEventListener("click", () => this.toggleMenu());
    this.menu?.addEventListener("click", (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "A") {
        this.closeMenu();
      }
    });
  }

  private toggleMenu(): void {
    if (!this.menu || !this.btn) return;
    const isOpen = this.menu.classList.toggle("active");
    this.btn.classList.toggle("open");
    this.btn.setAttribute("aria-expanded", isOpen.toString());
  }

  private closeMenu(): void {
    this.menu?.classList.remove("active");
    this.btn?.classList.remove("open");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  new MenuNavigation();
  new Catalogo();
});
