// Clé des réglages dans le navigateur, et script lancé dans <head> avant le premier affichage :
// il remet les réglages sur <html> pour éviter un saut quand la page s'ouvre.
// Fichier à part (sans "use client") pour que la mise en page, côté serveur, puisse l'importer.

export const CLE_OPTIONS = "rescape-2046-options";

export const SCRIPT_OPTIONS = `(function(){try{var o=JSON.parse(localStorage.getItem("${CLE_OPTIONS}")||"{}"),h=document.documentElement;if(o.animationsReduites)h.dataset.animations="reduites";if(o.texte==="grand")h.dataset.texte="grand"}catch(e){}})()`;
