<div align="center">

```
   ╔═══════════════════════════════════════════════╗
   ║          🦇   S A N G U I S   N O C T I S   🦇          ║
   ║         Crônicas da Transilvânia · MDCDLVI          ║
   ╚═══════════════════════════════════════════════╝
```

# 🩸 Sanguis Noctis

### *“Os mortos viajam depressa, e a noite pertence a quem não teme o que dorme sob a terra.”*

Um site gótico e vampírico, inspirado no folclore dos Cárpatos e nos jogos de vampiros.
Escuro, macabro e belo, com sangue, névoa, relâmpagos e uma alvorada no final.

![HTML5](https://img.shields.io/badge/HTML5-9b0a14?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-4a0509?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-e0141f?style=for-the-badge&logo=javascript&logoColor=white)
![Zero dependências](https://img.shields.io/badge/depend%C3%AAncias-zero-050304?style=for-the-badge)
![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-4a0509?style=for-the-badge)

**[🦇 Ver demonstração](https://sanguis-noctis.vercel.app/)** · **[🕯️ Reportar um bug](../../issues)** · **[🗡️ Contribuir](#-contribuindo)**

</div>

---

## 🕯️ Sobre

**Sanguis Noctis** (“Sangue da Noite”) é uma landing page de página única que mergulha na tradição vampírica da Transilvânia: strigoi, moroi, o castelo no penhasco e a lua rubra. Tudo foi feito **só com HTML, CSS e JavaScript puro**, em arquivos organizados por responsabilidade, sem frameworks, sem build e sem imagens externas. Todo o visual é desenhado em código (CSS, SVG e canvas).

> Objetivo de design: o mais obscuro e macabro possível, sem perder o charme e a beleza.

---

## ⛓️ Funcionalidades

### 🌑 Atmosfera
| Efeito | O que faz |
|---|---|
| 🌕 **Lua de sangue** | Pulsa lentamente e acompanha o mouse em paralaxe |
| 🏰 **Castelo em silhueta** | SVG com **janelas acesas** que tremulam como velas |
| 🌫️ **Névoa em camadas** | Duas camadas de neblina cinza e vermelha à deriva |
| 🦇 **Morcegos** | Voam pela tela em canvas, com asas que batem; um gigante cruza a lua |
| 🩸 **Chuva de sangue** | Gotas caem continuamente sobre o site |
| ⚡ **Relâmpagos** | Clarões aleatórios que iluminam tudo |
| 👁️ **Olhos na escuridão** | Pares de olhos vermelhos piscam e mudam de lugar |
| 💓 **Vinheta pulsante** | As bordas da tela batem como um coração |

### 🩸 Sangue
- **Título pingando**: “Sanguis Noctis” em blackletter, com gotas escorrendo das letras
- **Rastro de sangue** atrás do cursor
- **Gotas no topo de cada seção**
- **Barra de progresso** de sangue no topo da página

### 🚪 Transições
- **Cortina de sangue**: ao navegar pelo menu, uma cortina escorre cobrindo a tela e se retira revelando a seção
- **Revelação sombria**: os elementos surgem da escuridão, com blur e atraso aleatório
- **Entrada do título**: emerge desfocado e se fecha no lugar

### ⚜️ Detalhes
- Ilustrações em **SVG** desenhadas à mão para cada card
- Cards com **inclinação 3D** que segue o cursor
- **Glitch** no título ao passar o mouse
- **Som ambiente** gerado no navegador (Web Audio): vento nos Cárpatos, zumbido grave e batimentos cardíacos
- **🌅 Alvorada**: a última seção troca a noite pelo nascer do sol, com os efeitos sombrios sumindo

---

## 📜 Estrutura do site

```mermaid
flowchart LR
    A[🏰 Cripta] --> B[📖 Lenda dos Cárpatos]
    B --> C[🐺 Bestiário Noturno]
    C --> D[👑 As Sete Linhagens]
    D --> E[🕯️ Rituais de Proteção]
    E --> F[🩸 O Pacto]
    F --> G[🌅 Alvorada]
```

| Seção | Conteúdo |
|---|---|
| **Cripta** | Entrada com lua, castelo, título e portões |
| **Lenda** | Folclore dos strigoi, Vlad, o Empalador, e a criação de Drácula |
| **Bestiário** | Strigoi, Moroi, Vârcolac e Nosferatu |
| **Linhagens** | Cortes vampíricas originais, inspiradas no estilo dos jogos |
| **Rituais** | Alho, cruz, estaca de espinheiro e a espera pelo sol |
| **Pacto** | Botão interativo que escurece a tela e sussurra mensagens |
| **Alvorada** | O amanhecer que encerra a noite |

---

## 🚀 Como usar

### Rodando localmente
Não precisa instalar nada.

```bash
git clone https://github.com/eu-waliston/Sanguis-Noctis.git
cd Sanguis-Noctis
# abra o index.html no navegador, ou sirva com qualquer servidor estático:
npx serve .
```

### Publicando no GitHub Pages
1. Suba o projeto para um repositório (com o arquivo na raiz, chamado `index.html`).
2. Vá em **Settings → Pages**.
3. Em **Source**, escolha a branch `main` e a pasta `/ (root)`.
4. Em alguns minutos o site estará em `https://SEU-USUARIO.github.io/sanguis-noctis/`.

Funciona do mesmo jeito em Vercel, Netlify ou Cloudflare Pages: basta apontar para a pasta.

---

## 🎨 Personalizando

A identidade visual é controlada por variáveis CSS no início de `css/styles.css`:

```css
:root{
  --blood:  #9b0a14;  /* vermelho-sangue principal */
  --deep:   #4a0509;  /* vinho escuro */
  --bright: #e0141f;  /* vermelho vivo (brilhos) */
  --bone:   #d9cfc0;  /* cor de osso (texto) */
  --ash:    #8a8179;  /* cinza de cinzas */
  --void:   #050304;  /* o vazio */
}
```

| Quer mudar… | Onde mexer |
|---|---|
| Quantidade de morcegos | `for(var i=0;i<9;i++)bats.push(...)` |
| Intensidade da chuva de sangue | `for(var j=0;j<70;j++)rain.push(...)` |
| Frequência dos relâmpagos | `5000+Math.random()*9000` (em ms) |
| Gotas do título | laço com `i<16` no bloco “drips” |
| Posição das janelas do castelo | elementos `<rect>` dentro do SVG `.wins` |
| Textos das seções | HTML, dentro de cada `<section>` |

---

## 🧛 Referências e inspirações

- **Folclore romeno**: strigoi, moroi, vârcolac e as crenças dos Cárpatos e da Valáquia
- **Vlad III, o Empalador**, e o **Drácula** de Bram Stoker (1897)
- **Nosferatu** e o expressionismo gótico
- **Jogos de vampiros**: as cortes secretas e os pactos de sangue serviram de inspiração para as linhagens (todas com nomes e conceitos **originais**)
- **Paletas “vampíricas”** (vermelho-sangue, granada, preto e prata) e a tipografia blackletter com gotas de sangue

---

## ♿ Acessibilidade e performance

- Respeita `prefers-reduced-motion`, reduzindo estímulos visuais e revelando o conteúdo sem animações decorativas
- Canvas ajustado à densidade de pixels do dispositivo, com limite de DPR para equilibrar nitidez e custo
- Animações de canvas e relâmpagos pausadas quando a aba fica em segundo plano
- Navegação móvel com rolagem horizontal e foco visível para teclado
- Áudio iniciado somente após interação e com estado exposto por `aria-pressed`
- Estrutura leve, sem frameworks ou dependências JavaScript externas
- Layout com suporte às áreas seguras de celulares (*notch*)

> ⚠️ **Aviso:** o site tem clarões de relâmpago e luzes piscando (título, janelas). Pessoas sensíveis a estímulos luminosos devem ter cuidado.

---

## 🔤 Fontes

- [Cinzel](https://fonts.google.com/specimen/Cinzel): títulos e navegação
- [Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond): texto corrido
- [UnifrakturCook](https://fonts.google.com/specimen/UnifrakturCook): blackletter dos títulos

Todas sob a [SIL Open Font License](https://scripts.sil.org/OFL).

---

## 🗡️ Contribuindo

Contribuições são bem-vindas, como um vampiro em casa:

1. Faça um fork do projeto
2. Crie uma branch: `git checkout -b feature/nova-maldicao`
3. Commit: `git commit -m "feat: adiciona nova maldição"`
4. Push: `git push origin feature/nova-maldicao`
5. Abra um Pull Request

### 🦇 Ideias para o futuro
- [x] Painel para personalizar efeitos visuais, intensidade e áudio ambiente
- [x] Ficha interativa de personagem com escolha de linhagem, atributos e origem
- [x] Caminhos narrativos alternativos com escolhas e diferentes desfechos
- [x] Galeria de arte sombria com ilustrações vetoriais originais das criaturas e linhagens
- [x] Seletor de idioma com versões em inglês e romeno para a interface e novos módulos
- [x] Arquivo histórico e folclórico com referências externas e distinção entre história e ficção

---

## 🕯️ Experiência e continuidade do visitante

- **Introdução inicial:** apresenta os principais caminhos do universo, com opção de iniciar ou pular.
- **Progresso de exploração:** acompanha as seções descobertas e mantém o progresso entre visitas.
- **Preferências persistentes:** configurações de efeitos e volume são guardadas no navegador.
- **Personagem persistente:** a ficha criada pode ser reaberta e editada em visitas futuras.
- **Diálogos acessíveis:** navegação por teclado, fechamento com Escape, contenção do foco e retorno ao elemento que abriu o painel.

Os dados são armazenados localmente no navegador com `localStorage`; não há conta, servidor ou sincronização entre dispositivos.

---

## 🦇 Expansão interativa

- **Painel de ambiente:** ativa ou desativa chuva, relâmpagos e elementos atmosféricos, ajusta intensidade e volume.
- **Ficha de personagem:** escolhe nome, uma das sete linhagens, origem e distribui oito pontos entre quatro atributos. A ficha fica salva durante a sessão.
- **Narrativa ramificada:** decisões conduzem a quatro desfechos diferentes.
- **Galeria vetorial:** retratos SVG originais para criaturas e linhagens.
- **Idiomas:** português, inglês e romeno, com seletor no painel flutuante.
- **Arquivo:** contexto histórico de Vlad III, literatura de Bram Stoker e referências gerais ao folclore vampírico.

As escolhas da ficha e as preferências podem ser guardadas na sessão do navegador. As linhagens são ficcionais; as tradições folclóricas são apresentadas como variantes regionais, não como um cânone único.

---

## 🩸 Mundo vivo e continuidade

A expansão Living World transforma a exploração em uma jornada persistente, sem contas ou serviços externos.

- **Descobertas secretas:** sete selos escondidos em diferentes seções, com textos narrativos e registro de descoberta.
- **Conquistas:** dez marcos desbloqueáveis por exploração, criação de personagem, pacto, narrativa, retorno e investigação.
- **Diário da noite:** histórico local de visitas, seções descobertas, segredos e conquistas.
- **Mundo vivo:** presságios atmosféricos aparecem em intervalos variáveis, sem interromper diálogos ou a navegação.
- **Continuidade:** registra visitas e a data da última passagem, reconhece retornos e preserva o progresso.
- **Idiomas:** textos do novo sistema em português, inglês e romeno.
- **Acessibilidade:** controles por teclado, foco visível, diálogos com contenção de foco e respeito a `prefers-reduced-motion`.

Os dados dessa expansão ficam no navegador, sob a chave `noctis-living-world-v1`, usando `localStorage`. Não existe conta, sincronização entre dispositivos ou coleta remota. O diário pode ser limpo pela própria interface.

### Módulos

- `js/world.js`: estado da jornada, descobertas, conquistas, diário e eventos.
- `css/world.css`: componentes visuais da expansão.

---

## 📄 Licença

Distribuído sob a licença **MIT**. Veja o arquivo `LICENSE` para mais detalhes.

---

<div align="center">

### 🩸 *“Há sangue nas pedras, e a lua já sabe o seu nome.”* 🩸

**Feito à luz de velas · MMXXVI**

⭐ Se o site te assombrou, deixe uma estrela no repositório.

</div>
