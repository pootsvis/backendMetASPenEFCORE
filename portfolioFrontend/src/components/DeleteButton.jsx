import { useState } from 'react';

function DeleteButton({ onConfirm }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return <button type="button" onClick={() => setConfirming(true)}>Verwijderen</button>;
  }

  return (
    <span role="group" aria-label="Bevestig verwijderen">
      <span>Weet je het zeker?</span>
      <button type="button" onClick={onConfirm}>Ja, verwijderen</button>
      <button type="button" onClick={() => setConfirming(false)}>Annuleren</button>
    </span>
  );
}

export default DeleteButton;