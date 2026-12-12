import { useEffect, useRef } from 'react'
import './DescripitionModal.css'

export interface Certification {
    id: number
    curso: string
    instituicao: string
    imagem?: string
    descricao?: string
    cargaHoraria?: string
    habilidades?: string[]
    credencialUrl?: string
}

interface DescripitionModalProps {
    certification: Certification | null
    onClose: () => void
}

function DescripitionModal({ certification, onClose }: DescripitionModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const dialog = dialogRef.current
        if (!dialog) return

        if (certification && !dialog.open) {
            dialog.showModal()
        }

        if (!certification && dialog.open) {
            dialog.close()
        }
    }, [certification])

    // trava o scroll da página enquanto o modal está aberto
    useEffect(() => {
        if (!certification) return

        const previous = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = previous
        }
    }, [certification])

    return (
        <dialog
            ref={dialogRef}
            className="certification-modal"
            aria-labelledby="certification-modal-title"
            onClose={onClose} // dispara com Esc e com dialog.close()
            onClick={(event) => {
                // clique no backdrop (fora do conteúdo) fecha o modal
                if (event.target === event.currentTarget) onClose()
            }}
        >
            {certification && (
                <div className="certification-modal__content">
                    <button
                        type="button"
                        className="certification-modal__close"
                        onClick={onClose}
                        aria-label="Fechar"
                    >
                        ✕
                    </button>

                    {certification.imagem && (
                        <img
                            src={certification.imagem}
                            alt={`Certificado de ${certification.curso}`}
                            className="certification-modal__img"
                        />
                    )}

                    <h3 id="certification-modal-title" className="certification-modal__title">
                        {certification.curso}
                    </h3>

                    <p className="certification-modal__subtitle">{certification.instituicao}</p>

                    {certification.descricao && (
                        <p className="certification-modal__text">{certification.descricao}</p>
                    )}

                    {certification.cargaHoraria && (
                        <p className="certification-modal__info">
                            <strong>Carga horária:</strong> {certification.cargaHoraria}
                        </p>
                    )}

                    {certification.habilidades && certification.habilidades.length > 0 && (
                        <div className="certification-modal__tags">
                            {certification.habilidades.map((habilidade) => (
                                <span key={habilidade} className="trajetoria__skill-pill">
                                    {habilidade}
                                </span>
                            ))}
                        </div>
                    )}

                    {certification.credencialUrl && (
                        <a
                            href={certification.credencialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="trajetoria__botao trajetoria__botao--primario"
                        >
                            Verificar credencial
                        </a>
                    )}
                </div>
            )}
        </dialog>
    )
}

export default DescripitionModal