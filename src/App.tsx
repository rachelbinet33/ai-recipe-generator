import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

function App() {
  const [ingredients, setIngredients] = useState('')
  const [recipe, setRecipe] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setRecipe('')
    try {
      const response = await fetch('/api/recipe', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ ingredients }),
      })
      const data = await response.json()
      if (response.ok) setRecipe(data.recipe)
      else setError(data.error ?? 'משהו השתבש. נסו שוב.')
    } catch {
      setError('אין חיבור לשרת. נסו שוב.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="page" dir="rtl" lang="he">
      <h1>מה מבשלים היום?</h1>
      <form onSubmit={submit}>
        <label htmlFor="ingredients">אילו מצרכים יש לך בבית?</label>
        <textarea
          id="ingredients"
          rows={3}
          maxLength={300}
          required
          placeholder="עגבניות, ביצים, בצל, גבינה"
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
        />
        <button type="submit" disabled={loading || !ingredients.trim()}>
          {loading ? 'מכינים מתכון...' : 'תנו לי מתכון'}
        </button>
      </form>
      <div aria-live="polite">
        {error && <p className="error">{error}</p>}
        {recipe && <article className="recipe">{recipe}</article>}
      </div>
    </main>
  )
}

export default App
