import logo from "./assets/logo.png.png";
import khamrah from "./assets/khamrahQ.png.png";
import vibes from "./assets/vibes.png.png";
import charuto from "./assets/charuto.png.png";
import invicto from "./assets/invicto.png.png";
import intenseway from "./assets/intenseway.png.png";
import suave from "./assets/Suave.png.png";
import sac1 from "./assets/Sacchristbella1.png";
import sac2 from "./assets/SacVerse1.png";
import robe1 from "./assets/robe1.png";
import pagne1 from "./assets/pagnebatik1.png";

export default function App() {
  const products = [
    {
      name: "Khamrah Qahwa",
      brand: "Lattafa",
      note: "Gourmand, café, vanille, épices",
      badge: "Best Seller",
      image: khamrah,
    },
    {
      name: "Sugar Vibes",
      brand: "Aro-Fac",
      note: "Frais, vert, aromatique, moderne",
      badge: "Nouveauté",
      image: vibes,
    },
    {
      name: "Charuto Rouge",
      brand: "Pendora Scents",
      note: "Chaud, oriental, séduisant",
      badge: "Top Vente",
      image: charuto,
    },
    {
      name: "Invicto",
      brand: "Fragrance World",
      note: "Frais, boisé, dynamique",
      badge: "Quotidien",
      image: invicto,
    },
    {
      name: "Intense Wayfarer",
      brand: "Pendora Scents",
      note: "Intense, masculin, sophistiqué",
      badge: "Premium",
      image: intenseway,
    },
    {
      name: "Suave",
      brand: "Fragrance World",
      note: "Élégant, mystérieux, masculin",
      badge: "Nouveau",
      image: suave,
    },
  ];

  const fashion = [
    {
      title: "Sacs dames",
      desc: "Des sacs élégants pour le quotidien, les sorties et les cadeaux.",
      image: sac1,
    },
    {
      title: "Sacs tendance",
      desc: "Des modèles modernes pour compléter un look chic et féminin.",
      image: sac2,
    },
    {
      title: "Robes dames",
      desc: "Des robes tendance, féminines et faciles à porter.",
      image: robe1,
    },
    {
      title: "Pagnes batik",
      desc: "Des pagnes authentiques pour cérémonies, couture et style africain.",
      image: pagne1,
    },
  ];

  const waBase = "https://wa.me/22676501878?text=";
  const makeWa = (msg) => `${waBase}${encodeURIComponent(msg)}`;

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <header className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-neutral-950 via-emerald-950 to-neutral-900">
        <div className='absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_#22c55e,_transparent_30%),radial-gradient(circle_at_bottom_left,_#14b8a6,_transparent_25%),radial-gradient(circle_at_center,_#eab308,_transparent_18%)]' />

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div>
              <div className="inline-flex items-center gap-3 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                <img
                  src={logo}
                  alt="MnF Garden Store"
                  className="h-8 w-8 rounded-full object-cover"
                />
                <span>MnF Garden Store • Fragrance • Fashion • Beauty</span>
              </div>

              <div className="mt-8">
                <img
                  src={logo}
                  alt="MnF Garden Store"
                  className="h-58 w-58 rounded-3xl object-cover border border-white/10 shadow-2xl shadow-emerald-500/10"
                />
              </div>

              <h1 className="mt-5 text-4xl font-semibold tracking-tight md:text-6xl">
                Votre vitrine mode, parfum et beauté.
              </h1>

              <p className="mt-5 max-w-xl text-lg text-neutral-300">
                Découvrez nos parfums, sacs dames, robes et pagnes batik. Une
                boutique simple, élégante et pensée pour commander rapidement
                sur WhatsApp.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={makeWa(
                    "Bonjour MnF Garden Store, je souhaite commander un produit."
                  )}
                  className="rounded-2xl bg-emerald-500 px-6 py-3 font-medium text-neutral-950 shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02]"
                >
                  Commander sur WhatsApp
                </a>

                <a
                  href="#catalogue"
                  className="rounded-2xl border border-white/15 px-6 py-3 font-medium text-white transition hover:bg-white/5"
                >
                  Voir le catalogue
                </a>
              </div>

              <div className="mt-8 grid max-w-xl grid-cols-2 gap-4 text-sm text-neutral-300 md:grid-cols-4">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl">🌸</div>
                  <div className="mt-2 font-medium text-white">Parfums</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl">👜</div>
                  <div className="mt-2 font-medium text-white">Sacs</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl">👗</div>
                  <div className="mt-2 font-medium text-white">Robes</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-2xl">🧵</div>
                  <div className="mt-2 font-medium text-white">Batiks</div>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {products.slice(0, 4).map((p) => (
                <div
                  key={p.name}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-44 w-full rounded-2xl object-cover"
                  />

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-lg font-semibold">{p.name}</div>
                      <div className="text-sm text-neutral-400">{p.brand}</div>
                    </div>

                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-emerald-200">
                      {p.badge}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-neutral-300">{p.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      <section id="catalogue" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-semibold">Catalogue parfums</h2>
            <p className="mt-2 text-neutral-400">
              Une mini vitrine façon boutique premium, avec commande directe sur
              WhatsApp.
            </p>
          </div>

          <a
            href={makeWa(
              "Bonjour MnF Garden Store, je voudrais le catalogue complet."
            )}
            className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3 text-sm font-medium text-emerald-200"
          >
            Recevoir le catalogue sur WhatsApp
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {products.map((p) => (
            <article
              key={p.name}
              className="group rounded-3xl border border-white/10 bg-neutral-900/80 p-5 shadow-2xl shadow-black/20 transition hover:-translate-y-1 hover:border-emerald-400/30"
            >
              <img
                src={p.image}
                alt={p.name}
                className="h-56 w-full rounded-2xl object-cover"
              />

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold">{p.name}</h3>
                  <p className="text-sm text-neutral-400">{p.brand}</p>
                </div>

                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-emerald-200">
                  {p.badge}
                </span>
              </div>

              <p className="mt-3 text-sm leading-6 text-neutral-300">
                {p.note}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3 text-center text-xs text-neutral-300">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-base">⭐</div>
                  <div className="mt-1">Tenue</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-base">💨</div>
                  <div className="mt-1">Projection</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <div className="text-base">🔥</div>
                  <div className="mt-1">Top vente</div>
                </div>
              </div>

              <a
                href={makeWa(
                  `Bonjour MnF Garden Store, je veux commander ${p.name}.`
                )}
                className="mt-5 block rounded-2xl bg-white px-4 py-3 text-center font-medium text-neutral-950 transition hover:bg-emerald-300"
              >
                Commander {p.name}
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-neutral-900/60">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10">
          <div className="mb-8">
            <h2 className="text-3xl font-semibold">Mode femme</h2>
            <p className="mt-2 text-neutral-400">
              Une sélection simple et élégante pour compléter l’univers MnF
              Garden Store.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {fashion.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-56 w-full rounded-2xl object-cover"
                />
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-neutral-300">
                  {item.desc}
                </p>
                <a
                  href={makeWa(
                    `Bonjour MnF Garden Store, je veux voir vos ${item.title.toLowerCase()}.`
                  )}
                  className="mt-5 inline-block rounded-2xl border border-white/15 px-4 py-2 text-sm font-medium hover:bg-white/5"
                >
                  Voir sur WhatsApp
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 via-neutral-900 to-neutral-950 p-8">
            <h2 className="text-3xl font-semibold">
              Commande automatique WhatsApp
            </h2>

            <p className="mt-3 max-w-xl text-neutral-300">
              Chaque bouton du site envoie un message prérempli sur WhatsApp. Le
              client clique, choisit le produit et t’écrit directement.
            </p>

            <div className="mt-6 rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-emerald-100">
              Exemple de message :
              <br />
              <span className="text-white">
                Bonjour MnF Garden Store, je veux commander Khamrah Qahwa.
              </span>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <h2 className="text-3xl font-semibold">Contact & réseaux</h2>

            <div className="mt-6 space-y-4 text-neutral-300">
              <div>
                <span className="font-medium text-white">WhatsApp :</span> +226
                76 50 18 78
              </div>
              <div>
                <span className="font-medium text-white">Appel direct :</span>{" "}
                +226 51 17 18 13
              </div>
              <div>
                <span className="font-medium text-white">TikTok :</span>{" "}
                MnF.Garden.Store
              </div>
              <div>
                <span className="font-medium text-white">Facebook :</span> MnF
                Garden Store
              </div>
              <div>
                <span className="font-medium text-white">Site :</span>{" "}
                www.mnfgarden.store
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={makeWa(
                  "Bonjour MnF Garden Store, je souhaite avoir plus d'informations."
                )}
                className="rounded-2xl bg-emerald-500 px-5 py-3 font-medium text-neutral-950"
              >
                Écrire sur WhatsApp
              </a>
              <a
                href="tel:+22651171813"
                className="rounded-2xl border border-white/15 px-5 py-3 font-medium hover:bg-white/5"
              >
                Appeler
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-black/30">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-neutral-400 md:flex-row md:items-center md:justify-between md:px-10">
          <div>© 2026 MnF Garden Store</div>
          <div>Fragrance • Fashion • Beauty</div>
        </div>
      </footer>
    </div>
  );
}