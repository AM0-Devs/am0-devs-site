// Kendi dosyasında duran ürünler. Her ürün:
//   scripts/products/<slug>.mjs          { project, layout, story, facts }: projects.mjs kaydı, project-stories.mjs biçiminde
//                                        bölüm sırası ve tr/en/de anlatım, bot-facts.mjs biçiminde bot özeti
//   scripts/products/<slug>.visuals.mjs  { hero(ctx), stage(ctx), visuals: { ad: (ctx) => html } }: açılış görseli, liste sahnesi,
//                                        bölüm görselleri (ctx: product-visuals.mjs contextFor)
//   brand/products/<slug>.css, .js       yalnız görselleri kullanan sayfada yüklenir: HTML'de data-px="<slug>" aranır (ui.mjs)
//   brand/products/<slug>/               ürünün görselleri
import bugSurvivor from './bug-survivor.mjs';
import katabasis from './katabasis.mjs';
import optikNet from './optik-net.mjs';
import solma from './solma.mjs';

export const products = [optikNet, solma, katabasis, bugSurvivor];
