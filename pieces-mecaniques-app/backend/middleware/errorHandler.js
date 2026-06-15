export function errorHandler(err, req, res, next) {
  console.error(err);

  if (err.status === 401) {
    return res.status(401).json({ error: err.message || 'Non authentifié' });
  }

  if (err.status === 403) {
    return res.status(403).json({ error: err.message || 'Accès refusé' });
  }

  if (err.status === 404) {
    return res.status(404).json({ error: err.message || 'Non trouvé' });
  }

  if (err.status === 400) {
    return res.status(400).json({ error: err.message || 'Requête invalide' });
  }

  res.status(500).json({
    error: process.env.NODE_ENV === 'production'
      ? 'Erreur serveur'
      : err.message
  });
}
