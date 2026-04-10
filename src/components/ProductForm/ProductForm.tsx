import { useRef, useState } from 'react'
import { useProducts } from '../../hooks/useProducts'

export function ProductForm() {
  const { add, error } = useProducts()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const formRef = useRef<HTMLFormElement>(null)
  const [isValid, setIsValid] = useState(false)

  function handleFormChange() {
    if (formRef.current) {
      setIsValid(formRef.current.checkValidity())
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setSuccess(false)

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      await add({
        name: data.get('name') as string,
        price: Number(data.get('price')),
        description: data.get('description') as string,
      })
      setSuccess(true)
      form.reset()
    } catch {
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      onChange={handleFormChange}
      aria-label='Formulário de produto'
    >
      <div>
        <label htmlFor='name'>Nome</label>
        <input id='name' name='name' required />
      </div>
      <div>
        <label htmlFor='price'>Preço</label>
        <input id='price' name='price' type='number' required min={0} />
      </div>
      <div>
        <label htmlFor='description'>Descrição</label>
        <textarea id='description' name='description' required />
      </div>

      {error && <p role='alert'>{error}</p>}
      {success && <p role='status'>Produto criado com sucesso!</p>}

      <button disabled={!isValid || submitting} type='submit'>
        {submitting ? 'Salvando...' : 'Criar produto'}
      </button>
    </form>
  )
}
