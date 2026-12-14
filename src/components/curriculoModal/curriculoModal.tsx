import { useEffect, useRef } from 'react'
import './curriculoModal.css'

const base = import.meta.env.BASE_URL

type CurriculoModalProps = {
    aberto: boolean
    onFechar: () => void
}

function CurriculoModal({ aberto, onFechar }: CurriculoModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        if (aberto && !dialog.open) dialog.showModal()
        if (!aberto && dialog.open) dialog.close()
    }, [aberto])

    return (
        <dialog
            ref={dialogRef}
            className="curriculo-modal"
            aria-labelledby="curriculo-modal-titulo"
            onClose={onFechar}
            onClick={(e) => {
                // fecha ao clicar no fundo escuro
                if (e.target === e.currentTarget) e.currentTarget.close()
            }}
        >
            <div className="curriculo-modal__conteudo">
                <button
                    type="button"
                    className="curriculo-modal__fechar"
                    onClick={onFechar}
                    aria-label="Fechar"
                >
                    ×
                </button>

                <h3 id="curriculo-modal-titulo" className="curriculo-modal__titulo">
                    Baixar currículo
                </h3>
                <p className="curriculo-modal__texto">Escolha o formato</p>

                <a
                    className="trajetoria__botao trajetoria__botao--primario"
                    href={`${base}curriculo.pdf`}
                    download
                >
                    PDF
                </a>
                <a
                    className="trajetoria__botao trajetoria__botao--secundario"
                    href={`${base}curriculo.docx`}
                    download
                >
                    DOCX
                </a>
            </div>
        </dialog>
    )
}

export default CurriculoModal