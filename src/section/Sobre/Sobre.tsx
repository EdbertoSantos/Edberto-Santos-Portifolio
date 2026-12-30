import './Sobre.css'

const base = import.meta.env.BASE_URL

const softSkills = [
  { label: 'Adaptabilidade', image: `${base}/lideranca.png` },
  { label: 'Comunicação', image: `${base}/cuminicacao.png` },
  { label: 'Trabalho em equipe', image: `${base}/trabalhomeE.png` },
  { label: 'Criatividade', image: `${base}/criatividade.png` },
  { label: 'Visão analítica', image: `${base}/VisaoAnalitica.png` },
  { label: 'Resolução de problemas', image: `${base}/Rdeproblemas.png` },
]

function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="sobre__content">
        <h1 className="sobre__title">
          Pessoa, <span>processo</span> e propósito
        </h1>

        <div className="sobre__img_content">
          <div>
            <img
              src="/Edberto-Santos-Portifolio/jose.edberto.png"
              alt="José Edberto"
              className="sobre__img"
            />
            <p>José Edberto</p>
            <p>Recife · PE</p>
          </div>

          <div className="sobre__text_content">
            <p>
              Sou o Edberto. Comecei minha trajetória em tecnologia no suporte ao cliente, respondendo chamados. Daí vim para o back-end.
              <br /><br />
              Hoje curso Licenciatura em Computação na UFRPE e sou pesquisador de iniciação científica, trabalhando com visão computacional e IA para detectar ocorrências de segurança pública a partir de imagens de drone — um projeto que me deixa genuinamente empolgado, porque mistura tecnologia com impacto real.
              <br /><br />
              Gosto de aprender fazendo. Em hackathons, já construí desde uma API de machine learning para prever vulnerabilidade social até uma plataforma que verifica vazamentos de dados pessoais. No meu tempo "livre", estou estudando Java, explorando AWS e mexendo com Salesforce, sempre com um projeto novo puxando o outro.
              <br /><br />
              No fim das contas, o que me motiva é resolver problema de verdade: entender o que tá quebrado, por que quebrou, e construir algo melhor. Seja automatizando um processo chato de e-mail ou treinando um modelo pra reconhecer padrões em imagem, é essa curiosidade que me trouxe até aqui e é ela que eu quero continuar seguindo.
            </p>

            <div className="sobre__text">
              <p>Curiosidades</p>
              <ul>
                <li>🏀 Basquete</li>
                <li>🥋 Jiu-jitsu</li>
                <li>🚴 Ciclismo</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="sobre__SoftSkills">
          <p>Soft Skills</p>
          <ul className="sobre__SoftSkills-list">
            {softSkills.map((skill) => (
              <li key={skill.label} className="sobre__SoftSkills-item">
                <img
                  src={skill.image}
                  alt={skill.label}
                  className="sobre__SoftSkills-img"
                />
                <span>{skill.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* <div className="sobre__recomendation">
          <p>Recomendações</p>
          <ul>
            <li>
              <p className="sobre__recomendation-quote">"Excelente profissional..."</p>
              <div>
                <strong className="sobre__recomendation-name">Nome</strong>
                <span className="sobre__recomendation-role">Cargo · Empresa</span>
              </div>
            </li>
            <li>
              <p className="sobre__recomendation-quote">"Excelente profissional..."</p>
              <div>
                <strong className="sobre__recomendation-name">Nome</strong>
                <span className="sobre__recomendation-role">Cargo · Empresa</span>
              </div>
            </li>
            <li>
              <p className="sobre__recomendation-quote">"Excelente profissional..."</p>
              <div>
                <strong className="sobre__recomendation-name">Nome</strong>
                <span className="sobre__recomendation-role">Cargo · Empresa</span>
              </div>
            </li>
          </ul>
        </div> */}
      </div>
    </section>
  )
}

export default Sobre  