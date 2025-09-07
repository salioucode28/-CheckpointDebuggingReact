# 📝 Debugging Report – React App  

## 1. Lancement  
- Application démarrée avec `npm start`.  
- Ouverte sur `http://localhost:3000`.  

## 2. Inspection avec React DevTools  
- Vérifié le state dans `<App />`:  
  - `Person` contient bien `fullName`, `bio`, `imgSrc`, `profession`.  
  - `shows = false` au départ, toggle fonctionne.  
  - `elapsed = 0` et s’incrémente chaque seconde.  

## 3. Vérifications effectuées  
- Bouton **Show/Hide** → `shows` change correctement.  
- Image s’affiche sans erreur.  
- Chrono (`elapsed`) fonctionne et s’incrémente.  

## 4. Résultat final  
✅ Application fonctionnelle, aucun bug bloquant identifié.  
