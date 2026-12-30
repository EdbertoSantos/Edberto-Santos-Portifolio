import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import type { Experiencia } from '../../components/ExperienciaCard/ExperienciaCard'
import CertificationModal from '../../components/DescripitionModal/DescripitionModal'
import type { Certification } from '../../components/DescripitionModal/DescripitionModal'
import CurriculoModal from '../../components/curriculoModal/curriculoModal'
import './Trajetoria.css'

const base = import.meta.env.BASE_URL // já inclui /Edberto-Santos-Portifolio/

const experiencias: Experiencia[] = [
    {
        id: 1,
        periodo: 'SET 2026 — ATUALMENTE',
        modalidade: 'Híbrido',
        cargo: 'Pesquisador em Iniciação Científica',
        empresa: 'Universidade Federal Rural de Pernambuco (UFRPE) LABORATÓRIO DE PESQUISA Performance Evaluation and Data Analysis Lab (PEDAL)',
        bullets: [
            'Desenvolvo modelos de visão computacional em Python para detecção automática de ocorrências de segurança pública a partir de imagens capturadas por drones.',
            'Integro técnicas de inteligência artificial em ambientes de computação de borda (edge computing), no contexto do projeto de IoT e Computação em Nuvem para Monitoramento de Segurança.',
            'Pesquiso e implemento arquiteturas de deep learning aplicadas ao reconhecimento de padrões em imagens no plano de trabalho "Detecção automática de ocorrências de segurança pública em imagens".',
        ],
    },
    {
        id: 2,
        periodo: 'MAI 2025 — MAR 2026',
        modalidade: 'Presencial',
        cargo: 'Auxiliar administrativo Jr.',
        empresa: 'NE Soluções',
        bullets: [
            'Automatizei processos de triagem de e-mails e controle administrativo com Python e VBA, reduzindo retrabalho manual.',
            'Gerenciei comunicação com sistema de cadastro da Polícia Federal, garantindo a conformidade dos registros.',
            'Realizei suporte a sistemas de clientes e gestão logística de materiais.',
        ],
    },
    {
        id: 3,
        periodo: 'ABR 2023 — OUT 2023',
        modalidade: 'Híbrido',
        cargo: 'Estagiário Customer Care',
        empresa: 'Effetive Sistemas',
        bullets: [
            'Atendi e realizei triagem de chamados por e-mail e telefone, priorizando por urgência e impacto.',
            'Participei de reuniões com clientes nacionais e internacionais como interface com o time de desenvolvimento.',
            'Documentei incidentes e soluções recorrentes para base de conhecimento interna.',
        ],
    },
]

const formacoes: Certification[] = [
    {
        id: 1,
        curso: 'Licenciatura em Computação',
        instituicao: 'UFRPE — Recife · 2025 — em andamento (previsão de conclusão em 2029)',
        imagem: `${base}img_certificacao|formacao/-01458819.pdf`,
        descricao: 'Graduação voltada à formação de professores de computação, unindo fundamentos da área e práticas pedagógicas.',
    },
    {
        id: 2,
        curso: 'Análise e Desenvolvimento de Sistemas',
        instituicao: 'UNINASSAU — Recife · 2021 — 2023',
        imagem: `${base}img_certificacao|formacao/uninassau.png`,
        descricao: 'Curso superior de tecnologia focado em análise, projeto e desenvolvimento de sistemas.',
    },
]

const certificacoes: Certification[] = [
    {
        id: 1,
        curso: 'AWS Cloud Practitioner',
        instituicao: 'Start+ Rede Cidadã · Mar-Jul 2026',
        imagem: `${base}img_certificacao|formacao/aws.png`,
        descricao: 'Fundamentos de computação em nuvem na AWS: serviços principais, segurança, modelo de responsabilidade compartilhada e precificação.',
    },
    {
        id: 2,
        curso: 'Red Hat Application Development I: Programming in Java EE',
        instituicao: 'Red Hat · Nov 2025 - Fev 2026',
        imagem: `${base}img_certificacao|formacao/RHacademy.png`,
        descricao: 'Desenvolvimento de aplicações corporativas com Java EE.',
    },
    {
        id: 3,
        curso: 'Engenharia de Qualidade de Software [FAST 2025]',
        instituicao: 'CESAR School · Set-Dez 2025',
        imagem: `${base}img_certificacao|formacao/QScesar.jpeg`,
        descricao: 'Práticas de engenharia de qualidade de software, testes e garantia de qualidade.',
    },
    {
        id: 4,
        curso: 'Cibersegurança',
        instituicao: 'Start+ Rede Cidadã · Set-Dez 2024',
        imagem: `${base}certificados/ciberseguranca.webp`,
        descricao: 'Fundamentos de segurança da informação e boas práticas de proteção de sistemas e dados.',
    },
    {
        id: 5,
        curso: 'Inteligência Artificial',
        instituicao: 'Start+ Rede Cidadã · Mai-Set 2024',
        imagem: `${base}certificados/inteligencia-artificial.webp`,
        descricao: 'Introdução a inteligência artificial e aprendizado de máquina.',
    },
    {
        id: 6,
        curso: 'Trailmix Salesforce (Qualifica Recife)',
        instituicao: 'Salesforce Trailhead · Em andamento',
        descricao: 'Trilha de estudos na plataforma Salesforce, em andamento.',
    },
]

const hardSkills = [
    'Java',
    'Spring Boot',
    'Python',
    'FastAPI',
    'React',
    'APIs REST',
    'JWT',
    'AWS (EC2, Lambda, S3, CloudWatch)',
    'PostgreSQL',
    'MySQL',
    'Docker',
    'Git',
    'JUnit',
    'VBA',
    'Visão Computacional',
]

// ordem da esquerda para a direita: mais antigo → mais novo
const linhaDoTempo = [...experiencias].reverse()

/* ---------- helpers dos cards de formação / certificação ---------- */

// <img> não exibe PDF, então PDF cai no bloco colorido
const ehImagem = (src?: string) => !!src && !/\.pdf($|\?)/i.test(src)

const emAndamento = (item: Certification) => /em andamento/i.test(item.instituicao)

// tira "· Em andamento" do subtítulo (o selo já mostra isso)
const limparSub = (texto: string) => texto.replace(/\s*[·—]\s*em andamento/i, '')

// "UFRPE — Recife · 2025" → "UFRPE"
const rotulo = (item: Certification) => item.instituicao.split(/[—·]/)[0].trim()

// cor do bloco de fallback, estável para cada curso
const matiz = (texto: string) => {
    let h = 0
    for (const c of texto) h = (h * 31 + c.charCodeAt(0)) % 360
    return h
}

function Miniatura({ item }: { item: Certification }) {
    const [erro, setErro] = useState(false)
    const mostrarImagem = ehImagem(item.imagem) && !erro

    return (
        <span
            className="trajetoria__cert-thumb"
            style={{ '--h': matiz(item.curso) } as CSSProperties}
        >
            {mostrarImagem ? (
                <img
                    className="trajetoria__cert-img"
                    src={item.imagem}
                    alt=""
                    loading="lazy"
                    onError={() => setErro(true)}
                />
            ) : (
                <span className="trajetoria__cert-rotulo">{rotulo(item)}</span>
            )}

            {emAndamento(item) && (
                <span className="trajetoria__cert-badge">Em andamento</span>
            )}
        </span>
    )
}

function Trajetoria() {
    // um único estado atende formações e certificações (só um modal abre por vez)
    const [selectedItem, setSelectedItem] = useState<Certification | null>(null)
    const [curriculoAberto, setCurriculoAberto] = useState(false)
    // começa com o mais recente destacado
    const [experienciaAtiva, setExperienciaAtiva] = useState(experiencias[0].id)

    const carrosselRef = useRef<HTMLDivElement>(null)

    // começa rolado até o fim, para o mais novo aparecer em destaque
    useEffect(() => {
        const el = carrosselRef.current
        if (el) el.scrollLeft = el.scrollWidth
    }, [])

    const renderItem = (item: Certification, tipo: 'formacao' | 'certificacao') => (
        <button
            key={item.id}
            type="button"
            className="trajetoria__cert"
            onClick={() => setSelectedItem(item)}
            aria-haspopup="dialog"
        >
            <Miniatura item={item} />

            <span className="trajetoria__cert-corpo">
                <span className="trajetoria__cert-titulo">{item.curso}</span>
                <span className="trajetoria__cert-sub">{limparSub(item.instituicao)}</span>
                <span className="trajetoria__cert-cta">
                    {tipo === 'certificacao' && item.imagem ? 'Ver certificado →' : 'Ver detalhes →'}
                </span>
            </span>
        </button>
    )

    return (
        <section id="trajetoria" className="trajetoria">
            <div className="trajetoria__content">
                <h1 className="trajetoria__title">Trajetória profissional </h1>

                <div className="trajetoria__timeline">
                    <div className="trajetoria__carrossel" ref={carrosselRef}>
                        {linhaDoTempo.map((experiencia) => {
                            const ativa = experiencia.id === experienciaAtiva

                            return (
                                <article
                                    key={experiencia.id}
                                    className={`trajetoria__item ${ativa ? 'trajetoria__item--ativo' : ''}`}
                                    onClick={() => setExperienciaAtiva(experiencia.id)}
                                    onFocus={() => setExperienciaAtiva(experiencia.id)}
                                    tabIndex={0}
                                >
                                    <div className="trajetoria__item-topo">
                                        <span className="trajetoria__ponto" />
                                    </div>

                                    <div className="trajetoria__card">
                                        <span className="trajetoria__periodo">{experiencia.periodo}</span>
                                        <span className="trajetoria__modalidade">{experiencia.modalidade}</span>
                                        <h3 className="trajetoria__cargo">{experiencia.cargo}</h3>
                                        <p className="trajetoria__empresa">{experiencia.empresa}</p>
                                        <ul className="trajetoria__bullets">
                                            {experiencia.bullets.map((bullet) => (
                                                <li key={bullet}>{bullet}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </article>
                            )
                        })}
                    </div>
                </div>

                <div className="trajetoria__grid-info">
                    <div className="trajetoria__bloco">
                        <h4 className="trajetoria__bloco-titulo">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M22 10L12 5 2 10l10 5 10-5Z" strokeLinejoin="round" />
                                <path d="M6 12v5c0 1.5 3 3 6 3s6-1.5 6-3v-5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Formação
                            <span className="trajetoria__contagem">{formacoes.length}</span>
                        </h4>
                        <div className="trajetoria__lista trajetoria__lista--formacao">
                            {formacoes.map((item) => renderItem(item, 'formacao'))}
                        </div>
                    </div>

                    <div className="trajetoria__bloco">
                        <h4 className="trajetoria__bloco-titulo">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="8" r="6" />
                                <path d="M9 13.5 7 22l5-3 5 3-2-8.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            Certificações
                            <span className="trajetoria__contagem">{certificacoes.length}</span>
                        </h4>
                        <div className="trajetoria__lista trajetoria__lista--cert">
                            {certificacoes.map((item) => renderItem(item, 'certificacao'))}
                        </div>
                    </div>
                </div>

                <div className="trajetoria__skills">
                    <h4 className="trajetoria__bloco-titulo">
                        {"</>"} Hard Skills
                    </h4>
                    <div className="trajetoria__skills-lista">
                        {hardSkills.map((skill) => (
                            <span key={skill} className="trajetoria__skill-pill">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* TODO: Add arquive to download */}
                <div className="trajetoria__acoes">
                    <button
                        type="button"
                        className="trajetoria__botao trajetoria__botao--primario"
                        onClick={() => setCurriculoAberto(true)}
                        aria-haspopup="dialog"
                    >
                        Baixar currículo
                    </button>
                </div>
            </div>

            <CertificationModal
                certification={selectedItem}
                onClose={() => setSelectedItem(null)}
            />

            <CurriculoModal
                aberto={curriculoAberto}
                onFechar={() => setCurriculoAberto(false)}
            />
        </section>
    )
}

export default Trajetoria