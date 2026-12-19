const prodotti = [
  { id: 1, nome: "Felpa Nera", prezzo: 29.99, descrizione: "Cotone pesante, taglia M/L" },
  { id: 2, nome: "T-Shirt Bianca", prezzo: 14.99, descrizione: "100% cotone" },
  { id: 3, nome: "Cappellino Logo", prezzo: 12.50, descrizione: "Regolabile, taglia unica" }
];

let carrello = JSON.parse(localStorage.getItem("carrello")) || [];

const catalogoEl = document.getElementById("catalogo");
const conteggioEl = document.getElementById("conteggio");
const pannelloEl = document.getElementById("carrello-pannello");
const listaEl = document.getElementById("lista-carrello");
const totaleEl = document.getElementById("totale");

function mostraCatalogo() {
  catalogoEl.innerHTML = "";
  prodotti.forEach((p) => {
    const div = document.createElement("div");
    div.className = "scheda";
    div.innerHTML = `
      <h3>${p.nome}</h3>
      <p>${p.descrizione}</p>
      <p class="prezzo">€${p.prezzo.toFixed(2)}</p>
      <button onclick="aggiungiAlCarrello(${p.id})">Aggiungi</button>
    `;
    catalogoEl.appendChild(div);
  });
}

function aggiungiAlCarrello(id) {
  const prodotto = prodotti.find((p) => p.id === id);
  carrello.push(prodotto);
  salvaEAggiorna();
}

function salvaEAggiorna() {
  localStorage.setItem("carrello", JSON.stringify(carrello));
  conteggioEl.textContent = carrello.length;
  listaEl.innerHTML = "";
  let totale = 0;

  carrello.forEach((item, index) => {
    totale += item.prezzo;
    const li = document.createElement("li");
    li.innerHTML = `${item.nome} - €${item.prezzo.toFixed(2)} <button onclick="rimuovi(${index})">X</button>`;
    listaEl.appendChild(li);
  });

  totaleEl.textContent = totale.toFixed(2);
}

function rimuovi(index) {
  carrello.splice(index, 1);
  salvaEAggiorna();
}

document.getElementById("btn-carrello").addEventListener("click", () => {
  pannelloEl.classList.toggle("nascosto");
});

document.getElementById("btn-svuota").addEventListener("click", () => {
  carrello = [];
  salvaEAggiorna();
});

mostraCatalogo();
salvaEAggiorna();