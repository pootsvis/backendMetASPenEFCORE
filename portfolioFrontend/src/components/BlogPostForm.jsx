import { useState } from 'react';
import ErrorMessage from './ErrorMessage';

function BlogPostForm({ initialValues, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const today = new Date().toLocaleDateString('sv-SE');
  
  function handleChange(event) {
    setValues({ ...values, [event.target.name]: event.target.value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError(null);
    setBusy(true);
    try {
      await onSubmit(values);
    } catch (err) {
      setError(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <ErrorMessage error={error} />

      <label htmlFor="titel">Titel</label>
      <input id="titel" name="titel" required value={values.titel} onChange={handleChange} />

      <label htmlFor="inhoud">Inhoud</label>
      <textarea id="inhoud" name="inhoud" required
                value={values.inhoud} onChange={handleChange} />

      <label htmlFor="publicatieDatum">Publicatiedatum</label>
      <input
        id="publicatieDatum"
        name="publicatieDatum"
        type="date"
        max={today}
        value={values.publicatieDatum}
        onChange={handleChange}
      />

      <button type="submit" disabled={busy}>{busy ? 'Bezig...' : submitLabel}</button>
    </form>
  );
}

export default BlogPostForm;