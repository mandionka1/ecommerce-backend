




//le bon

// middleware/authMiddleware.js
import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
  try {
    // Récupérer le header Authorization
   console.log('Headers reçus :', req.headers);
  const authHeader = req.headers['authorization'] || req.headers['Authorization'];
  console.log('authHeader trouvé :', authHeader)
    if (!authHeader) {
      return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
    }

    // Si le format est "Bearer token"
    const parts = authHeader.split(' ');
    let token;
    if (parts.length === 2 && parts[0].toLowerCase() === 'bearer') {
      token = parts[1];
    } else {
      token = authHeader; // au cas où tu ne mets pas "Bearer", mais juste le token
    }

    if (!token) {
      return res.status(401).json({ message: 'Accès refusé. Token manquant.' });
    }

    // Vérifier le token
    const secret = process.env.JWT_SECRET;  // Assure-toi d'avoir défini JWT_SECRET dans .env
    if (!secret) {
      console.error('JWT_SECRET non défini');
      return res.status(500).json({ message: 'Erreur serveur : configuration JWT manquante.' });
    }

    const decoded = jwt.verify(token, secret);
    // Tu peux mettre des infos dans req.user pour les utiliser plus tard dans les routes
    req.user = decoded;

    next();
  } catch (err) {
    console.error('Erreur dans authMiddleware:', err);
    return res.status(403).json({ message: 'Token invalide.' });
  }
};

export default authMiddleware;











