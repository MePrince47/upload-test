// src/app/services/upload.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface UploadData {
  source: string;
  dateHeure: string;
  tailleKo: number;
  typeDonnees: string;
  typeChargement: string;
  annotation: string;
  statut: string;
  auteur: string;
  action: string;
}

// Données statiques
const uploads: UploadData[] = [
  {
    source: "Гипрозем",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 1022,
    typeDonnees: "Orthophotoplan",
    typeChargement: "Manuel",
    annotation: "Lorem ipsum dolor sit amet…",
    statut: "✅ OK",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  },
  {
    source: "O’zdaqyerloyiha",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 675,
    typeDonnees: "NDVI",
    typeChargement: "Automatique",
    annotation: "Texte de 50–100 caractères et ellipse…",
    statut: "❌ ERREUR",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  },
  {
    source: "Гипрозем",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 1112,
    typeDonnees: "Carte de vol",
    typeChargement: "Manuel",
    annotation: "Texte de 50–100 caractères et ellipse…",
    statut: "❌ ERREUR",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  },
  {
    source: "O’zdaqyerloyiha",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 809,
    typeDonnees: "NDWI",
    typeChargement: "Automatique",
    annotation: "Texte de 50–100 caractères et ellipse…",
    statut: "✅ OK",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  },
  {
    source: "Гипрозем",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 1022,
    typeDonnees: "NDWI",
    typeChargement: "Automatique",
    annotation: "Texte de 50–100 caractères et ellipse…",
    statut: "❌ ERREUR",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  },
  {
    source: "O’zdaqyerloyiha",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 805,
    typeDonnees: "NDWI",
    typeChargement: "Manuel",
    annotation: "Texte de 50–100 caractères et ellipse…",
    statut: "✅ OK",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  },
  {
    source: "O’zdaqyerloyiha",
    dateHeure: "27.10.2025 18:34",
    tailleKo: 1022,
    typeDonnees: "NDWI",
    typeChargement: "Automatique",
    annotation: "Texte de 50–100 caractères et ellipse…",
    statut: "✅ OK",
    auteur: "Agro.worker.@gmail.com",
    action: "✎"
  }
];

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  constructor() { }
  
  //Ici c'est notre méthode qui retourne les uploads avec un délai simulé de 2 secondes
  getUploads(): Observable<UploadData[]> {
    return of(uploads).pipe(delay(2000));
  }
}
