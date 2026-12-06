import { useState } from 'react';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';
import styles from './Index.module.css';

function Index() {
    const [localizacao, setLocalizacao] = useState('São Paulo, SP');
    const [material, setMaterial] = useState('');
    const [ecopontos, setEcopontos] = useState([]);
    const [carregando, setCarregando] = useState(false);
    const [mensagem, setMensagem] = useState('');

    async function buscarEcopontos(event) {
        event?.preventDefault();

        const cidade = localizacao.split(',')[0].trim();

        if (!cidade) {
            setMensagem('Informe uma cidade para realizar a busca.');
            setEcopontos([]);
            return;
        }

        setCarregando(true);
        setMensagem('');

        try {
            const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';
            const apiKey = import.meta.env.VITE_API_KEY;
            const params = new URLSearchParams({ cidade });
            const resposta = await fetch(`${apiBase}/api/ecopontos?${params}`, {
                headers: apiKey ? { 'x-api-key': apiKey } : {}
            });

            if (!resposta.ok) {
                throw new Error(resposta.status === 401
                    ? 'A API exige uma chave válida. Configure o VITE_API_KEY.'
                    : 'Não foi possível consultar os ecopontos.');
            }

            const dados = await resposta.json();
            const encontrados = Array.isArray(dados) ? dados : [];
            const filtrados = material
                ? encontrados.filter((ecoponto) => {
                    const categorias = ecoponto.ecoponto_categoria || [];
                    return categorias.some(({ categoria_material: categoria }) =>
                        categoria?.slug === material ||
                        categoria?.nome?.toLowerCase().includes(material)
                    );
                })
                : encontrados;

            setEcopontos(filtrados);
            setMensagem(filtrados.length
                ? `${filtrados.length} ecoponto(s) encontrado(s).`
                : 'Nenhum ecoponto encontrado para essa busca.');
        } catch (erro) {
            setEcopontos([]);
            setMensagem(erro.message);
        } finally {
            setCarregando(false);
        }
    }

    return (
        <div className={styles.pagina}>
            <Header />
            <main className={styles.conteudo}>
                <section className={styles.hero}>
                    <div className={styles.apresentacao}>
                        <div className={styles.seloRede}><b className={styles.seloIcone}>✳</b> REDE MUNICIPAL DE LOGÍSTICA REVERSA AUDITADA</div>
                        <h1>Descarte certo, conecte cooperativas e <b>regenere sua cidade.</b></h1>
                        <p className={styles.descricao}>Encontre em segundos onde descartar eletrônicos, baterias, recicláveis, óleo vegetal e resíduos especiais de forma legal, rastreada e gerando renda direta aos catadores locais.</p>
                    </div>
                    <aside className={styles.painelIndicadores}>
                        <div className={styles.indicadoresCabecalho}><b>INDICADORES EM TEMPO REAL</b><i className={styles.indicadorOnline} /></div>
                        <div className={styles.indicadoresGrid}>
                            <div className={styles.indicador}><strong>+142</strong><p>Ecopontos<br />Ativos</p></div>
                            <div className={styles.indicador}><strong>48</strong><p>Cooperativas</p></div>
                            <div className={styles.indicador}><strong>380t</strong><p>Recicladas/Mês</p></div>
                        </div>
                        <div className={styles.meta}><b className={styles.metaIcone}>♧</b><div><strong>Meta de Desvio Coletivo: 84%</strong><p>Evitados 540.000 kg de emissões de CO₂eq</p></div></div>
                    </aside>
                </section>

                <form className={styles.busca} onSubmit={buscarEcopontos}>
                    <div className={styles.camposBusca}>
                        <label className={styles.campo}><b className={styles.iconeCampo}>⌖</b><input type="text" value={localizacao} onChange={(event) => setLocalizacao(event.target.value)} placeholder="São Paulo, SP" aria-label="Localização" /></label>
                        <label className={styles.campo}><b className={styles.iconeCampo}>♧</b><select value={material} onChange={(event) => setMaterial(event.target.value)}><option value="">Todos os Materiais</option><option value="eletronicos">Eletrônicos</option><option value="pilhas">Pilhas e baterias</option><option value="oleo">Óleo de cozinha</option><option value="reciclaveis">Recicláveis</option><option value="residuos">Resíduos especiais</option></select></label>
                        <button className={styles.botaoBuscar} type="submit" disabled={carregando}><b>⌕</b>{carregando ? 'Buscando...' : 'Encontrar Ecopontos'}</button>
                    </div>
                    {mensagem && <p className={styles.mensagemBusca}>{mensagem}</p>}
                    {ecopontos.length > 0 && <div className={styles.listaEcopontos}>{ecopontos.map((ecoponto) => <article className={styles.cardEcoponto} key={ecoponto.id_ecoponto}><strong>{ecoponto.nome_fantasia || 'Ecoponto'}</strong><b>{ecoponto.endereco_completo || `${ecoponto.bairro || ''}, ${ecoponto.cidade || ''}`}</b></article>)}</div>}
                    <div className={styles.buscasFrequentes}><strong>Buscas Frequentes:</strong><b>🔋 Pilhas Usadas</b><b>🟡 Óleo de Cozinha</b><b>💻 Descarte TI</b><b>📍 Perto de mim agora</b></div>
                </form>

                <section className={styles.rotasDescarte}>
                    <div className={styles.rotasCabecalho}>
                        <div>
                            <p className={styles.rotasSelo}>ROTAS DE DESCARTE RESPONSÁVEL</p>
                            <h2>O que você precisa destinar hoje?</h2>
                        </div>
                        <a href="#guia" className={styles.manualLink}>Acessar manual completo de descontaminação →</a>
                    </div>

                    <div className={styles.rotasGrid}>
                        <article className={styles.rotaCard}>
                            <b className={styles.rotaIcone}>▣</b>
                            <div className={styles.rotaTituloLinha}><h3>Eletrônicos &amp; E-lixo</h3><small className={styles.tagVerde}>Rastreável</small></div>
                            <p>Computadores obsoletos, fiações de cobre, monitores, periféricos e telefones fora de uso. Recuperação de metais nobres e contenção de componentes tóxicos.</p>
                            <a href="#eletronicos">32 Pontos Coletando <b>›</b></a>
                        </article>

                        <article className={styles.rotaCard}>
                            <b className={styles.rotaIcone}>♨</b>
                            <div className={styles.rotaTituloLinha}><h3>Óleo Vegetal Usado</h3><small className={styles.tagVerde}>Biodiesel</small></div>
                            <p>Óleos de fritura residencial ou comercial filtrados e engarrafados em PET. Cada litro recolhido impede a poluição de até 25.000 litros d&apos;água.</p>
                            <a href="#oleo">64 Cooperativas de Sabão/Biodiesel <b>›</b></a>
                        </article>

                        <article className={styles.rotaCard}>
                            <b className={styles.rotaIcone}>♙</b>
                            <div className={styles.rotaTituloLinha}><h3>Vidros &amp; Garrafas</h3><small className={styles.tagVermelha}>Manejo Seguro</small></div>
                            <p>Potes, copos partidos e recipientes de conservas. Embalagem correta para evitar cortes em catadores e 100% de infinitude no ciclo de fusão do vidro.</p>
                            <a href="#vidros">41 Ecopontos Dedicados <b>›</b></a>
                        </article>

                        <article className={styles.rotaCard}>
                            <b className={styles.rotaIcone}>▣</b>
                            <div className={styles.rotaTituloLinha}><h3>Baterias &amp; Pilhas</h3><small className={styles.tagVerde}>Metais Pesados</small></div>
                            <p>Pilhas alcalinas, baterias recarregáveis e neutro sem união: descarte estritamente neutro sem oxidação do lençol freático por chumbo e cádmio.</p>
                            <a href="#pilhas">78 Coletores Farmacêuticos &amp; Varejo <b>›</b></a>
                        </article>

                        <article className={styles.rotaCard}>
                            <b className={styles.rotaIcone}>♻</b>
                            <div className={styles.rotaTituloLinha}><h3>Plásticos &amp; Embalagens</h3><small className={styles.tagAmarela}>Alta Demanda</small></div>
                            <p>Polietileno (PEAD), PET, caixas Tetra Pak multicamadas e filmes transparentes. Base fundamental de cadeia circular e logística reversa comunitária.</p>
                            <a href="#plasticos">Todos os Ecopontos (142) <b>›</b></a>
                        </article>

                        <article className={styles.rotaCard}>
                            <b className={styles.rotaIcone}>⌑</b>
                            <div className={styles.rotaTituloLinha}><h3>Orgânicos &amp; Compostagem</h3><small className={styles.tagVerde}>Hortas Urbanas</small></div>
                            <p>Cascas de frutas, restos vegetais e borra de café encaminhados para minhocários e compostagem comunitária e compostagem em hortas de bairros periféricos.</p>
                            <a href="#organicos">19 Pontos &amp; Pátios Municipais <b>›</b></a>
                        </article>
                    </div>
                </section>

                <section className={styles.mapaSection}>
                    <div className={styles.mapaPainel}>
                        <div className={styles.mapaCabecalho}>
                            <h2><b aria-hidden="true">▦</b> Malha de Coleta em Tempo Real</h2>
                            <i className={styles.statusMapa} aria-label="Sistema operacional" />
                        </div>
                        <div className={styles.mapaArea}>
                            <iframe
                                title="Mapa de pontos de coleta em São Paulo"
                                src="https://www.openstreetmap.org/export/embed.html?bbox=-46.8270%2C-23.6640%2C-46.4850%2C-23.4300&amp;layer=mapnik&amp;marker=-23.5505%2C-46.6333"
                                loading="lazy"
                            />
                            <div className={styles.mapaResumo}>
                                <b aria-hidden="true">➤</b>
                                <div>
                                    <strong>Sua Localização Aproximada</strong>
                                    <p>3 Ecopontos e 2 cooperativas credenciadas em um raio de até 2.4 km.</p>
                                </div>
                            </div>
                            <a className={styles.mapaExpandir} href="https://www.openstreetmap.org/?mlat=-23.5505&amp;mlon=-46.6333#map=12/-23.5505/-46.6333" target="_blank" rel="noreferrer">Ver mapa em tela cheia ↗</a>
                        </div>
                        <p className={styles.mapaLegenda}>Legenda: Pontos Verdes = Triagem Total | Pontos Azuis = Eletroeletrônicos</p>
                    </div>

                    <article className={styles.cooperativaPainel}>
                        <small className={styles.cooperativaDestaque}>Cooperativa Destaque da Semana</small>
                        <div className={styles.cooperativaTopo}>
                            <div>
                                <h2>Coop Recicla Viver Brasil</h2>
                                <p>Av. das Nações Unidas, 1420 - Pinheiros, SP</p>
                            </div>
                            <div className={styles.cooperativaAvatar} aria-label="Cooperativa">RV</div>
                        </div>
                        <div className={styles.capacidadeCabecalho}>
                            <strong>Capacidade do Pátio Hoje</strong>
                            <small>62% (Recebendo normalmente)</small>
                        </div>
                        <div className={styles.capacidadeBarra} aria-label="Capacidade de 62 por cento">
                            <i />
                        </div>
                        <p className={styles.capacidadeAtualizacao}>Atualizado há 14 minutos pelo gestor</p>

                        <div className={styles.materiaisPainel}>
                            <p>MATERIAIS COM BÔNUS DE PONTUAÇÃO:</p>
                            <div>
                                <b>PET Branco e Cristal</b>
                                <b>Papelão Ondulado</b>
                                <b>Alumínio prensado</b>
                                <b>+120 pts/Ecoponto</b>
                            </div>
                        </div>

                        <p className={styles.horario}><i aria-hidden="true">◷</i> Horário: Seg a Sex das 07h30 às 18h00 | Sábados até 13h00</p>

                        <div className={styles.cooperativaAcoes}>
                            <a className={styles.botaoComoChegar} href="https://www.openstreetmap.org/directions?to=-23.5648%2C-46.6915" target="_blank" rel="noreferrer">◈ Como Chegar</a>
                            <a className={styles.botaoDetalhes} href="#detalhes">Detalhes</a>
                        </div>
                    </article>
                </section>

                <section className={styles.processoSection}>
                    <p className={styles.processoSelo}>PASSO A PASSO DESCOMPLICADO</p>
                    <h2>Como transformar seu resíduo em impacto positivo</h2>
                    <p className={styles.processoDescricao}>Um fluxo fluido em três etapas para fechar o ciclo de consumo com rastreabilidade auditada.</p>

                    <div className={styles.processoGrid}>
                        <article className={styles.processoCard}>
                            <div className={styles.processoCardTopo}><b>01</b><i aria-hidden="true">♙</i></div>
                            <h3>Identifique &amp; Higienize</h3>
                            <p>Consulte nosso guia para limpar embalagens, separar componentes e acondicionar os resíduos de forma segura, evitando acidentes com os triladores.</p>
                            <a href="#guia">⊙ Dica: Uma rápida enxaguada basta</a>
                        </article>

                        <article className={styles.processoCard}>
                            <div className={styles.processoCardTopo}><b>02</b><i aria-hidden="true">⌖</i></div>
                            <h3>Localize o Ponto Ideal</h3>
                            <p>Filtre pelo material exato que você acumulou. Veja a capacidade do ponto, horários de recepção e se a unidade oferece passagem digital instantânea.</p>
                            <a href="#mapa">△ Rotas integradas com Waze &amp; Maps</a>
                        </article>

                        <article className={styles.processoCard}>
                            <div className={styles.processoCardTopo}><b>03</b><i aria-hidden="true">♜</i></div>
                            <h3>Entregue &amp; Pontue</h3>
                            <p>Ao descarregar, escaneie o QR Code do operador da cooperativa. Converta seus créditos em dinheiro ou benefícios, selos ESG e descontos no IPTU inteiro.</p>
                            <a href="#pontuacao">◉ Validação por tecnologia distribuída</a>
                        </article>
                    </div>
                </section>

                <section className={styles.adminSection}>
                    <div className={styles.adminConteudo}>
                        <p className={styles.adminSelo}>◇ Programa de Fortalecimento da Cadeia de Catadores</p>
                        <h2>Você administra um ecoponto ou cooperativa de reciclagem?</h2>
                        <p className={styles.adminDescricao}>Cadastre seu ponto gratuitamente na plataforma Ecoloop. Receba materiais pré-triados diretamente da comunidade, aumente sua taxa de valor agregado e obtenha visibilidade nos balanços ESG de grandes indústrias.</p>
                        <div className={styles.adminBeneficios}>
                            <p><b>◎</b><strong>Preço Justo Garantido:</strong> Tabela balizada sem intermediários opacos</p>
                            <p><b>⌁</b><strong>Gestão de Estoque:</strong> Software em nuvem simplificado para balanças</p>
                        </div>
                        <div className={styles.adminAcoes}>
                            <a href="#cadastrar">♜ Cadastrar Ecoponto Agora</a>
                            <a href="#portal">Acessar Portal da Cooperativa →</a>
                        </div>
                    </div>

                    <article className={styles.relatorioCard}>
                        <div className={styles.relatorioTopo}>
                            <b aria-hidden="true">▦</b>
                            <div><strong>Relatório de Conformidade</strong><small>Créditos de Reciclagem Homologados</small></div>
                        </div>
                        <div className={styles.validacaoLinha}><p>Valorização da tonelada média entregue</p><strong>+34.8%</strong></div>
                        <div className={styles.validacaoBarra}><i /></div>
                        <div className={styles.graficoCabecalho}><p>Aumentou a Renda Direta (Catadores Cooperados)</p><p>Trimestre 2024</p></div>
                        <div className={styles.graficoBarras} aria-label="Gráfico de conformidade">
                            <i /><i /><i /><i /><i /><i /><i />
                        </div>
                        <p className={styles.auditoria}>◈ 100% aderente à PNRS Lei 12.305<br /><small>Auditado por Bureau Veritas</small></p>
                    </article>
                </section>

                <section className={styles.historiasSection}>
                    <div className={styles.historiasCabecalho}>
                        <div>
                            <p>HISTÓRIAS DE TRANSFORMAÇÃO REAL</p>
                            <h2>O elo humano da economia circular</h2>
                        </div>
                        <small>⫳ Mais de 1.840 famílias impactadas diretamente</small>
                    </div>

                    <div className={styles.historiasGrid}>
                        <article className={styles.depoimentoCard}>
                            <div className={styles.avaliacao}><b aria-label="5 estrelas">☆ ☆ ☆ ☆ ☆</b><small>Parceria Verificada (2 anos)</small></div>
                            <blockquote>“Antes do Ecoloop, recebíamos os resíduos todos misturados com caros e restos orgânicos. Hoje, a vizinhança traz os eletrônicos e o papelão já limpos e separados. Nossa velocidade de triagem quadruplicou e conseguimos pagar R$ 1.100 a mais por mês para cada mãe de família associada.”</blockquote>
                            <div className={styles.autora}><i aria-label="Dona Severina da Silva">DS</i><div><strong>Dona Severina da Silva</strong><small>Presidente da Cooperativa Nova Esperança • Zona Leste, SP</small></div></div>
                        </article>

                        <aside className={styles.transparenciaCard}>
                            <p>TRANSPARÊNCIA SOCIAL</p>
                            <div className={styles.valorTotal}><b>R$ 2.4 Milhões</b><i aria-hidden="true">♙</i></div>
                            <small>Injetados diretamente nas contas de catadores autônomos e cooperativas cadastradas através de compras de créditos reversos em 2023/2024.</small>
                            <div className={styles.compromisso}>
                                <i aria-hidden="true">♧</i>
                                <div><strong>Compromisso Desvio Zero de Aterro</strong><p>Garantia de que 98,2% dos volumes catalogados chegam à reciclagem industrial.</p></div>
                            </div>
                        </aside>
                    </div>

                    <div className={styles.acaoColetiva}>
                        <div><p>AÇÃO COLETIVA IMEDIATA</p><h2>Tem um eletrônico quebrado parado no armário?</h2><small>Descubra qual ecoponto parceiro está com campanha de recolhimento de componentes de computadores e esta semana com bônus verde.</small></div>
                        <div className={styles.acaoBotoes}><a href="#eletronicos">⌕ Ver Ecopontos de E-lixo</a><a href="#preparar">Como Preparar</a></div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default Index;
