"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
class Catalogo {
    constructor() {
        this.todosCursos = [];
        this.container = document.getElementById("cursosGrid");
        this.searchInput = document.getElementById("filter-input");
        if (this.container && this.searchInput) {
            this.init();
        }
    }
    init() {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("Inicializando init...");
            try {
                const response = yield fetch("./cursos.json");
                if (!response.ok)
                    throw new Error("Erro ao carregar dados");
                this.todosCursos = yield response.json();
                this.render(this.todosCursos);
                this.setupFilter();
            }
            catch (error) {
                console.error("Erro ao inicializar:", error);
                if (this.container) {
                    this.container.innerHTML = `<p>Erro ao carregar os cursos.</p>`;
                }
            }
        });
    }
    setupFilter() {
        var _a;
        (_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.addEventListener("input", () => {
            var _a;
            const query = ((_a = this.searchInput) === null || _a === void 0 ? void 0 : _a.value.toLowerCase()) || "";
            const filtered = this.todosCursos.filter((curso) => curso.nivel.toLowerCase().includes(query) ||
                curso.nome.toLowerCase().includes(query));
            this.render(filtered);
        });
    }
    render(cursos) {
        console.log("Renderizando cursos:", cursos);
        if (!this.container)
            return;
        if (cursos.length === 0) {
            this.container.innerHTML = `<p class="empty-msg">Nenhum curso encontrado</p>`;
            return;
        }
        this.container.innerHTML = cursos
            .map((curso) => `
        <article class="plan-card">
          <div class="card-header">
            <span class="label">${curso.nivel}</span>
            <h3>${curso.nome}</h3>
          </div>
          <div class="card-body">
            <p>${curso.descricao}</p>
          </div>
          
          <button class="btn-primary">Saber mais</button>
        </article>`)
            .join("");
    }
}
class MenuNavigation {
    constructor() {
        this.btn = document.getElementById("btnMenu");
        this.menu = document.getElementById("menuLinks");
        if (this.btn && this.menu) {
            this.bindEvents();
        }
    }
    bindEvents() {
        var _a, _b;
        (_a = this.btn) === null || _a === void 0 ? void 0 : _a.addEventListener("click", () => this.toggleMenu());
        (_b = this.menu) === null || _b === void 0 ? void 0 : _b.addEventListener("click", (e) => {
            const target = e.target;
            if (target.tagName === "A") {
                this.closeMenu();
            }
        });
    }
    toggleMenu() {
        if (!this.menu || !this.btn)
            return;
        const isOpen = this.menu.classList.toggle("active");
        this.btn.classList.toggle("open");
        this.btn.setAttribute("aria-expanded", isOpen.toString());
    }
    closeMenu() {
        var _a, _b;
        (_a = this.menu) === null || _a === void 0 ? void 0 : _a.classList.remove("active");
        (_b = this.btn) === null || _b === void 0 ? void 0 : _b.classList.remove("open");
    }
}
window.addEventListener("DOMContentLoaded", () => {
    new MenuNavigation();
    new Catalogo();
});
