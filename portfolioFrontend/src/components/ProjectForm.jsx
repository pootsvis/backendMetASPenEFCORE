import { useState } from 'react';
import ErrorMessage from './ErrorMessage';

function ProjectForm({ initialValues, submitLabel, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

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

      <label htmlFor="beschrijving">Beschrijving</label>
      <textarea id="beschrijving" name="beschrijving" required
                value={values.beschrijving} onChange={handleChange} />

      <label htmlFor="categorie">Categorie</label>
      <input id="categorie" name="categorie" required value={values.categorie} onChange={handleChange} />

      <label htmlFor="githubUrl">GitHub-URL</label>
      <input id="githubUrl" name="githubUrl" type="url" required
             value={values.githubUrl} onChange={handleChange} />

      <button type="submit" disabled={busy}>{busy ? 'Bezig...' : submitLabel}</button>
    </form>
  );
}

export default ProjectForm;